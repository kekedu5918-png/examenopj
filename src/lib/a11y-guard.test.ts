import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Garde-fous accessibilité (revue générale 2026-12-23, chantier 8) :
 * - les tokens texte de la DA H atteignent ≥ 4,5:1 sur les fonds clairs ;
 * - les micro-textes ne retombent pas dans les gris dilués mesurés à
 *   ~3,0–4,3:1 par les audits (opacités sur warning/danger/gris) ;
 * - le bouton compte de l'en-tête garde une zone tactile ≥ 44 px ;
 * - pas de libellé « Fermer » nu dupliqué sur les composants corrigés.
 */

function read(path: string): string {
  return readFileSync(path, 'utf8');
}

function listSources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) return listSources(p);
    return /\.(ts|tsx)$/.test(entry.name) && !/\.test\.(ts|tsx)$/.test(entry.name) ? [p] : [];
  });
}

function luminance([r, g, b]: [number, number, number]): number {
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(fg: [number, number, number], bg: [number, number, number]): number {
  const [l1, l2] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  return (l1 + 0.05) / (l2 + 0.05);
}

function ijTokens(): Map<string, [number, number, number]> {
  const css = read('src/styles/globals.css');
  const tokens = new Map<string, [number, number, number]>();
  for (const m of css.matchAll(/--(ij-[a-z0-9-]+):\s*(\d+)\s+(\d+)\s+(\d+);/g)) {
    if (!tokens.has(m[1])) tokens.set(m[1], [Number(m[2]), Number(m[3]), Number(m[4])]);
  }
  return tokens;
}

describe('a11y — contrastes des tokens texte DA H', () => {
  it('chaque token texte atteint 4,5:1 sur bg, surface et surface-2', () => {
    const tokens = ijTokens();
    const backgrounds = ['ij-bg', 'ij-surface', 'ij-surface-2'] as const;
    const textTokens = ['ij-text', 'ij-text-muted', 'ij-text-subtle', 'ij-accent', 'ij-warning', 'ij-danger'] as const;
    for (const t of textTokens) {
      for (const b of backgrounds) {
        const ratio = contrast(tokens.get(t)!, tokens.get(b)!);
        expect(ratio, `${t} sur ${b}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('aucun micro-texte dilué sous 4,5:1 ne revient (opacités interdites sur les textes porteurs)', () => {
    const forbidden: [RegExp, string][] = [
      [/text-ij-warning\/\d/, 'text-ij-warning/<opacité>'],
      [/text-ij-danger\/\d/, 'text-ij-danger/<opacité>'],
      [/text-\[#9a6b12\]/, 'text-[#9a6b12] (ambre clair, remplacé par ij-warning)'],
      [/text-\[#111113\]\/(45|50|55)\b/, 'text-[#111113]/45–55'],
      [/text-\[#5f5f64\]\/\d/, 'text-[#5f5f64]/<opacité>'],
      [/text-\[#1b4d3e\]\/70\b/, 'text-[#1b4d3e]/70'],
      [/placeholder:text-\[#5f5f64\]\/\d/, 'placeholder dilué'],
      [/text-\[#1a7f4b\]/, 'text-[#1a7f4b] (vert succès à ~4,4:1 sur fond teinté, remplacé par le token #1b4d3e)'],
      [/text-\[#177245\]/, 'text-[#177245] (ancien vert succès hors charte, remplacé par le token #1b4d3e)'],
      [/text-\[#c0392b\]/, 'text-[#c0392b] (ancien rouge erreur hors charte, remplacé par le token #991b1b)'],
    ];
    for (const file of listSources('src')) {
      const content = read(file);
      for (const [pattern, label] of forbidden) {
        expect(content, `${file} : ${label}`).not.toMatch(pattern);
      }
    }
  });
});

describe('a11y — palette sémantique unifiée (lot design 10/10, 2026-12-28)', () => {
  it('aucune couleur de l’ancienne 2ᵉ palette codée en dur ne revient dans les sources', () => {
    // Ancienne palette hors charte (audit design 2026-12-28, défaut P1) :
    // succès #177245 → token #1b4d3e, erreur #c0392b → token #991b1b,
    // alerte #9a6b12 → token #92600a. Toutes variantes (texte, fond, bordure,
    // opacités) interdites : la correction de charte doit rester globale.
    const legacy = /#(177245|c0392b|9a6b12)/i;
    for (const file of listSources('src')) {
      expect(read(file), `${file} : ancienne palette sémantique`).not.toMatch(legacy);
    }
  });

  it('aucune classe arbitraire ne recode un hex de token sémantique (finitions 2026-12-28)', () => {
    // Les rôles sémantiques vivent dans les tokens --ij-* (globals.css) et
    // s'utilisent via les classes ij-accent / ij-success / ij-warning /
    // ij-danger. Recoder la valeur en classe arbitraire (`bg-[#1b4d3e]`,
    // `text-[#991b1b]`…) rouvrirait la dette « unifiée en valeurs, pas en
    // système » relevée par l'évaluation du lot seuils. Seul
    // `src/lib/design-tokens.ts` (miroir JS pour SVG/canvas) peut porter
    // les valeurs, et le test ci-dessous vérifie qu'il reste synchronisé.
    const arbitraryTokenHex = /[a-z-]+-\[#(1b4d3e|991b1b|92600a)\]/i;
    for (const file of listSources('src')) {
      expect(read(file), `${file} : classe arbitraire sur un token sémantique`).not.toMatch(
        arbitraryTokenHex,
      );
    }
  });

  it('le miroir JS des tokens (design-tokens.ts) reste synchronisé avec globals.css', () => {
    const tokens = ijTokens();
    const mirror = read('src/lib/design-tokens.ts');
    const roles: Record<string, string> = {
      accent: 'ij-accent',
      success: 'ij-success',
      warning: 'ij-warning',
      danger: 'ij-danger',
    };
    for (const [role, token] of Object.entries(roles)) {
      const m = mirror.match(new RegExp(`${role}:\\s*'#([0-9a-f]{6})'`, 'i'));
      expect(m, `rôle ${role} absent du miroir JS`).not.toBeNull();
      const hex = m![1];
      const rgb: [number, number, number] = [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
      expect(rgb, `${role} (miroir JS) vs ${token} (globals.css)`).toEqual(tokens.get(token));
    }
  });
});

describe('a11y — vert succès texte (11.4)', () => {
  it('#1b4d3e (token succès DA H) atteint ≥ 4,5:1 sur blanc et sur les fonds teintés du site', () => {
    const success: [number, number, number] = [0x1b, 0x4d, 0x3e];
    const backgrounds: [string, [number, number, number]][] = [
      ['blanc #ffffff', [255, 255, 255]],
      ['surface #fffffe', [255, 255, 254]],
      ['bg teinté #f7f7f5', [247, 247, 245]],
      ['surface-2 #f0f0ec', [240, 240, 236]],
      ['fond désactivé #e9ebe7', [233, 235, 231]],
    ];
    for (const [label, bg] of backgrounds) {
      expect(contrast(success, bg), `#1b4d3e sur ${label}`).toBeGreaterThanOrEqual(4.5);
    }
    // L'ancien token ne passait pas le fond teinté le plus sombre : preuve du défaut corrigé.
    expect(contrast([0x1a, 0x7f, 0x4b], [240, 240, 236])).toBeLessThan(4.5);
  });
});

describe('a11y — cibles tactiles et libellés', () => {
  it('bouton compte de l’en-tête : zone tactile ≥ 44 px (h-11 w-11)', () => {
    const menu = read('src/components/account-menu.tsx');
    expect(menu).toContain('h-11 w-11');
    expect(menu).not.toContain('h-9 w-9');
  });

  it('libellés « Fermer » distincts et explicites (pas de doublon nu)', () => {
    const table = read('src/components/infractions/InfractionsTable.tsx');
    // Le tiroir de détail a été retiré du tableau par le chantier 1 (liste en
    // sommaire) : il ne doit y rester aucun libellé « Fermer » nu.
    expect(table).not.toContain("aria-label='Fermer'");
    const tooltip = read('src/components/ui/ArticleTooltip.tsx');
    expect(tooltip).toContain("aria-label='Fermer la définition de l’article'");
    expect(tooltip).not.toContain("aria-label='Fermer'");
  });
});

describe('palette unifiée — lot « design — système complet » (2026-12-28)', () => {
  it('aucune classe couleur arbitraire en hex ne subsiste dans les sources', () => {
    // Avant ce lot : 2 196 classes du type `text-[#111113]`, `bg-[#ffffff]`,
    // `border-[#e6e6e1]`… recodaient les valeurs des tokens. Toutes ont été
    // migrées vers les classes ij (échelle neutre + rôles sémantiques).
    // Seuls les fichiers de test (exclus de listSources) peuvent encore
    // citer des hex — comme motifs interdits du présent garde-fou.
    const arbitraryHexClass =
      /(bg|text|border|ring|from|via|to|fill|stroke|divide|placeholder|caret|accent|decoration|outline|shadow)-\[#[0-9a-fA-F]{3,8}\]/;
    for (const file of listSources('src')) {
      expect(read(file), `${file} : classe arbitraire hex`).not.toMatch(arbitraryHexClass);
    }
  });

  it('aucune classe ds-* ne subsiste (migration vers les classes ij)', () => {
    const dsClass = /(bg|text|border|ring|from|via|to|fill|stroke|divide)-ds-/;
    for (const file of listSources('src')) {
      expect(read(file), `${file} : classe ds-*`).not.toMatch(dsClass);
    }
  });

  it('les anciennes palettes parallèles restent supprimées', () => {
    const css = read('src/styles/globals.css');
    // Définitions de variables des palettes legacy (les commentaires de
    // suppression, qui les citent avec un « * », ne matchent pas ce motif).
    expect(css).not.toMatch(/--(ds|navy|slate|blue|gold)-[a-z0-9-]+\s*:/);
    expect(css).not.toMatch(/--card-(bg|border)\s*:/);
    const config = read('tailwind.config.ts');
    expect(config).not.toMatch(/^\s+(navy|gold|examen|orde|ds):\s*\{/m);
  });

  it('le miroir JS complet (sémantique + neutre) reste synchronisé avec globals.css', () => {
    const tokens = ijTokens();
    const mirror = read('src/lib/design-tokens.ts');
    const mapping: Record<string, string> = {
      accent: 'ij-accent',
      success: 'ij-success',
      warning: 'ij-warning',
      danger: 'ij-danger',
      accentSoft: 'ij-accent-soft',
      accentMid: 'ij-accent-mid',
      warningSoft: 'ij-warning-soft',
      warningDeep: 'ij-warning-deep',
      dangerSoft: 'ij-danger-soft',
      dangerDeep: 'ij-danger-deep',
      disabledBg: 'ij-disabled-bg',
      disabledText: 'ij-disabled-text',
      bg: 'ij-bg',
      surface: 'ij-surface',
      surface2: 'ij-surface-2',
      surface3: 'ij-surface-3',
      border: 'ij-border',
      borderMedium: 'ij-border-medium',
      borderStrong: 'ij-border-strong',
      text: 'ij-text',
      textMuted: 'ij-text-muted',
      textSubtle: 'ij-text-subtle',
      primary: 'ij-primary',
    };
    for (const [key, token] of Object.entries(mapping)) {
      const m = mirror.match(new RegExp(`\\b${key}:\\s*'#([0-9a-f]{6})'`, 'i'));
      expect(m, `clé ${key} absente du miroir JS`).not.toBeNull();
      const hex = m![1];
      const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      expect(rgb, `${key} (miroir JS) vs ${token} (globals.css)`).toEqual(tokens.get(token));
    }
  });

  it('les variables shadcn restent synchronisées avec les tokens ij (Δ ≤ 1 par canal)', () => {
    const css = read('src/styles/globals.css');
    const tokens = ijTokens();
    const hslVars = new Map<string, [number, number, number]>();
    for (const m of css.matchAll(/--([a-z-]+):\s*(\d+)\s+(\d+)%\s+(\d+)%;/g)) {
      if (!hslVars.has(m[1])) hslVars.set(m[1], [Number(m[2]), Number(m[3]), Number(m[4])]);
    }
    const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
      const sn = s / 100;
      const ln = l / 100;
      const c = (1 - Math.abs(2 * ln - 1)) * sn;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = ln - c / 2;
      let rgb: [number, number, number];
      if (h < 60) rgb = [c, x, 0];
      else if (h < 120) rgb = [x, c, 0];
      else if (h < 180) rgb = [0, c, x];
      else if (h < 240) rgb = [0, x, c];
      else if (h < 300) rgb = [x, 0, c];
      else rgb = [c, 0, x];
      return [
        Math.round((rgb[0] + m) * 255),
        Math.round((rgb[1] + m) * 255),
        Math.round((rgb[2] + m) * 255),
      ];
    };
    const mapping: Record<string, string> = {
      background: 'ij-bg',
      foreground: 'ij-text',
      muted: 'ij-surface-2',
      'muted-foreground': 'ij-text-muted',
      popover: 'ij-surface',
      'popover-foreground': 'ij-text',
      border: 'ij-border',
      input: 'ij-border',
      card: 'ij-surface',
      'card-foreground': 'ij-text',
      primary: 'ij-primary',
      'primary-foreground': 'ij-bg',
      secondary: 'ij-surface-2',
      'secondary-foreground': 'ij-text',
      accent: 'ij-accent-soft',
      'accent-foreground': 'ij-text',
      destructive: 'ij-danger',
      'destructive-foreground': 'ij-bg',
      ring: 'ij-accent',
    };
    for (const [varName, token] of Object.entries(mapping)) {
      const hsl = hslVars.get(varName);
      expect(hsl, `variable shadcn --${varName} introuvable`).toBeDefined();
      const rgb = hslToRgb(...hsl!);
      const target = tokens.get(token)!;
      const deltas = rgb.map((v, i) => Math.abs(v - target[i]));
      expect(
        Math.max(...deltas),
        `--${varName} (rendu ${rgb}) vs ${token} (${target}) : Δ par canal`,
      ).toBeLessThanOrEqual(1);
    }
  });

  it('la page design-system documente les mêmes valeurs que globals.css', () => {
    const tokens = ijTokens();
    const page = read('src/app/design-system/page.tsx');
    const entries = [...page.matchAll(/name: '--(ij-[a-z0-9-]+)', light: '#([0-9a-f]{6})'/gi)];
    expect(entries.length).toBeGreaterThanOrEqual(20);
    for (const [, name, hex] of entries) {
      const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      expect(rgb, `design-system : ${name} documenté ${hex}`).toEqual(tokens.get(name));
    }
  });
});
