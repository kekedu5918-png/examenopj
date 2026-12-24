import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

import { CHAINES_CORRIGES } from '@/data/chaine/chaine-corriges';
import { CHAINES_SUJETS, toChaineSujetLibre } from '@/data/chaine/chaine-sujets';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import { plainInfractionName } from '@/utils/infraction-slug';

import { applyChaineProgressToMission, buildDailyMission, type DailyMissionInput } from '../mission';
import { applySessionOutcomes, countChaineSessionsOnDay, emptyRetestLedger } from '../retest';

import { familyKeywords, screenLabelsBeforeResolution } from './labels';

function tokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[’']/g, ' ')
      .split(/[^a-zàâäéèêëîïôöùûüç-]+/i)
      .map((w) => w.trim())
      .filter(Boolean),
  );
}

describe('contenu — 6 micro-sujets manuscrits', () => {
  it('6 sujets, chaînes de 3 à 5 maillons, corrigés alignés', () => {
    expect(CHAINES_SUJETS).toHaveLength(6);
    expect(CHAINES_CORRIGES).toHaveLength(6);
    for (const sujet of CHAINES_SUJETS) {
      expect(sujet.maillons.length).toBeGreaterThanOrEqual(3);
      expect(sujet.maillons.length).toBeLessThanOrEqual(5);
      const corrige = CHAINES_CORRIGES.find((c) => c.sujetId === sujet.id);
      expect(corrige, `corrigé manquant pour ${sujet.id}`).toBeDefined();
      expect(corrige!.maillons).toHaveLength(sujet.maillons.length);
      sujet.maillons.forEach((m, i) => {
        expect(m.options.length, `${sujet.id}/${m.id} : au moins 3 voisines`).toBeGreaterThanOrEqual(3);
        const c = corrige!.maillons[i];
        expect(c.bonneOption).toBeGreaterThanOrEqual(0);
        expect(c.bonneOption).toBeLessThan(m.options.length);
        // La bonne option est bien la qualification du corrigé.
        expect(m.options[c.bonneOption].toLowerCase()).toContain(
          c.qualification.split(':')[0].slice(0, 12).toLowerCase().trim().slice(0, 8),
        );
        // Méthode : ordre matériel → moral → légal, PRQC complet.
        expect(c.materiel.length).toBeGreaterThan(20);
        expect(c.moral.length).toBeGreaterThan(20);
        expect(c.prqc).toContain('Prévu');
        expect(c.prqc).toContain('Réprimé');
        expect(c.prqc).toContain('Qualification :');
        expect(c.prqc).toContain('Classification :');
        // Réfutation en une phrase (les « art. » ne comptent pas).
        expect(
          c.refutation.replace(/art\./gi, 'art').split('.').filter(Boolean).length,
        ).toBeLessThanOrEqual(2);
        // Aucune peine chiffrée au premier plan du feedback.
        expect(c.refutation).not.toMatch(/\d+\s*(ans|mois)\s+d’emprisonnement/);
        expect(c.prqc).not.toMatch(/\d+\s*(ans|mois)\s+d’emprisonnement/);
      });
    }
  });

  it('positions des bonnes réponses mélangées (jamais toujours la même)', () => {
    const positions = CHAINES_CORRIGES.flatMap((c) => c.maillons.map((m) => m.bonneOption));
    expect(new Set(positions).size).toBeGreaterThanOrEqual(3);
  });

  it('chaque fiche « Voir la fiche » existe dans le catalogue des 168 fiches', () => {
    const catalog = enrichInfractionCatalog(getInfractionsCatalog());
    const stripArticle = (n: string) =>
      plainInfractionName(n)
        .toLowerCase()
        .replace(/’/g, "'")
        .replace(/^(?:le|la|les)\s+|^l'\s*/i, '');
    const names = new Set(catalog.map((item) => stripArticle(item.infraction)));
    for (const corrige of CHAINES_CORRIGES) {
      for (const m of corrige.maillons) {
        if (m.fiche === null) continue;
        expect(names.has(stripArticle(m.fiche)), `fiche introuvable : ${m.fiche}`).toBe(true);
      }
    }
  });

  it('exemple travaillé : complet sur le sujet témoin, estompé ensuite, absent à la fin', () => {
    const niveaux = CHAINES_SUJETS.map((s) => {
      const ex = s.maillons[0].exemple;
      if (!ex) return 0;
      return (ex.materiel ? 1 : 0) + (ex.moral ? 1 : 0);
    });
    expect(niveaux[0]).toBe(2);
    expect(niveaux[niveaux.length - 1]).toBe(0);
    for (let i = 1; i < niveaux.length; i += 1) {
      expect(niveaux[i]).toBeLessThanOrEqual(niveaux[i - 1]);
    }
    // L'exemple ne nomme jamais la qualification (c'est la réponse).
    for (const sujet of CHAINES_SUJETS) {
      const ex = sujet.maillons[0].exemple;
      if (!ex) continue;
      const corrige = CHAINES_CORRIGES.find((c) => c.sujetId === sujet.id)!;
      // Les éléments peuvent reprendre le vocabulaire des faits (matière,
      // jugement v3), mais jamais la qualification elle-même, qui est la
      // réponse demandée.
      const exText = `${ex.materiel ?? ''} ${ex.moral ?? ''}`.toLowerCase();
      expect(
        exText.includes(corrige.maillons[0].qualification.toLowerCase()),
        `${sujet.id} : l’exemple nomme la qualification`,
      ).toBe(false);
    }
  });
});

describe('RÈGLE ANTI-FUITE — aucun libellé avant résolution ne nomme une famille à venir', () => {
  it('balayage automatique : fil, titres, boutons, intro — pour les 6 sujets, à chaque position', () => {
    for (const sujet of CHAINES_SUJETS) {
      const corrige = CHAINES_CORRIGES.find((c) => c.sujetId === sujet.id)!;
      for (let current = 0; current < sujet.maillons.length; current += 1) {
        const labels = screenLabelsBeforeResolution(sujet, current, current);
        const labelTokens = tokens(labels.join(' · '));
        for (let j = current; j < sujet.maillons.length; j += 1) {
          for (const kw of familyKeywords(corrige.maillons[j].qualification)) {
            expect(
              labelTokens.has(kw),
              `${sujet.id} écran Q${current + 1} : le libellé fuit « ${kw} » de Q${j + 1} (${labels.join(' | ')})`,
            ).toBe(false);
          }
        }
      }
    }
  });

  it('le feedback d’un maillon résolu ne nomme pas la famille d’un maillon suivant', () => {
    for (const corrige of CHAINES_CORRIGES) {
      corrige.maillons.forEach((m, i) => {
        const feedbackTokens = tokens(`${m.distracteurPrincipal} ${m.refutation}`);
        // Un mot de famille déjà légitimement présent dans la question du
        // maillon résolu (sa propre qualification ou son distracteur, ex.
        // « violences » en Q2 et Q4 du même sujet) n'est pas une fuite :
        // la fuite, c'est un mot de famille NOUVEAU pour un maillon suivant.
        const ownKeywords = new Set(familyKeywords(m.qualification));
        for (let j = i + 1; j < corrige.maillons.length; j += 1) {
          for (const kw of familyKeywords(corrige.maillons[j].qualification)) {
            if (ownKeywords.has(kw)) continue;
            expect(
              feedbackTokens.has(kw),
              `${corrige.sujetId} feedback Q${i + 1} : fuite « ${kw} » de Q${j + 1}`,
            ).toBe(false);
          }
        }
      });
    }
  });
});

describe('non-fuite des corrigés (direction B et sujet public)', () => {
  it('le sujet public ne contient aucun champ de corrigé', () => {
    const raw = JSON.stringify(CHAINES_SUJETS);
    for (const champ of ['bonneOption', 'prqc', 'refutation', 'distracteurPrincipal', 'pointKey']) {
      expect(raw).not.toContain(champ);
    }
    for (const corrige of CHAINES_CORRIGES) {
      for (const m of corrige.maillons) {
        expect(raw).not.toContain(m.article);
        expect(raw).not.toContain(m.prqc);
      }
    }
  });

  it('le sujet libre (direction B) ne contient ni options ni corrigé', () => {
    for (const sujet of CHAINES_SUJETS) {
      const libre = JSON.stringify(toChaineSujetLibre(sujet));
      expect(libre).not.toContain('options');
      const corrige = CHAINES_CORRIGES.find((c) => c.sujetId === sujet.id)!;
      for (const m of corrige.maillons) {
        expect(libre).not.toContain(m.qualification);
        expect(libre).not.toContain(m.article);
      }
      // Les options de la direction A ne fuient pas non plus en B.
      for (const maillon of sujet.maillons) {
        for (const opt of maillon.options) {
          expect(libre).not.toContain(opt);
        }
      }
    }
  });

  it('le module de corrigés est verrouillé server-only', () => {
    const src = readFileSync(join(process.cwd(), 'src/data/chaine/chaine-corriges.ts'), 'utf8');
    expect(src).toContain("import 'server-only'");
    const srcPublic = readFileSync(join(process.cwd(), 'src/data/chaine/chaine-sujets.ts'), 'utf8');
    expect(srcPublic).not.toContain('chaine-corriges');
  });
});

describe('branchements — registre d’erreurs / SM-2 et mission du jour', () => {
  it('une erreur de chaîne alimente le registre existant (source « chaine », à re-tester)', () => {
    const result = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 'chaine-test-1',
      day: '2026-12-24',
      outcomes: [
        {
          itemKey: 'chaine:temoin-appartement:q2',
          source: 'chaine',
          pointKey: 'chaine:vol-local-habitation',
          pointLabel: 'Vol dans un local d’habitation',
          label: 'Vol dans un local d’habitation',
          themeLabel: 'Atteintes aux biens',
          reference: 'art. 311-1 et 311-4 du code pénal',
          ok: false,
        },
      ],
    });
    expect(result.marked).toHaveLength(1);
    expect(result.marked[0].status).toBe('a-retester');
    expect(result.marked[0].source).toBe('chaine');
  });

  const baseInput: DailyMissionInput = {
    parisDay: '2026-12-24',
    hasFullAccess: false,
    dueCards: [],
    now: new Date('2026-12-24T09:00:00Z'),
    mistakeCount: 0,
    weakestTheme: null,
    masteredDefinitions: 0,
    totalDefinitions: 164,
    nextLesson: { title: 'Garde à vue — placement', href: '/dashboard/parcours' },
    usedToday: { quizQuestions: 0, flashcards: 0 },
    doneToday: { flashcardsReviewed: 0, quizQuestions: 0, definitionsMastered: 0, lessonsCompleted: 0 },
  };

  it('phase Consolider + chaîne disponible → quête « chaine » proposée (3 quêtes max)', () => {
    const mission = buildDailyMission({ ...baseInput, examPhase: 'consolider', chaineDisponible: true });
    expect(mission.quests.length).toBeLessThanOrEqual(3);
    const q = mission.quests.find((quest) => quest.kind === 'chaine');
    expect(q).toBeDefined();
    expect(q!.href).toBe('/entrainement/chaine');
    expect(q!.status).toBe('todo');
  });

  it('sans chaîne disponible, ou hors phase Consolider → aucune quête « chaine »', () => {
    const sans = buildDailyMission({ ...baseInput, examPhase: 'consolider' });
    expect(sans.quests.some((q) => q.kind === 'chaine')).toBe(false);
    const autrePhase = buildDailyMission({
      ...baseInput,
      examPhase: 'simulations',
      chaineDisponible: true,
    });
    expect(autrePhase.quests.some((q) => q.kind === 'chaine')).toBe(false);
  });

  it('progression réelle : une chaîne terminée aujourd’hui valide la quête', () => {
    const mission = buildDailyMission({
      ...baseInput,
      examPhase: 'consolider',
      chaineDisponible: true,
      doneToday: { ...baseInput.doneToday, chainesTerminees: 1 },
    });
    const q = mission.quests.find((quest) => quest.kind === 'chaine');
    expect(q?.status).toBe('done');
  });

  it('registre local : les sessions « chaine-…-<epoch> » traitées comptent les chaînes terminées du jour', () => {
    const todayTs = new Date('2026-12-24T10:00:00Z').getTime();
    const yesterdayTs = new Date('2026-12-23T10:00:00Z').getTime();
    const ledger = {
      ...emptyRetestLedger(),
      processedSessionIds: [
        `chaine-temoin-appartement-${todayTs}`,
        `chaine-violences-domicile-commun-${todayTs}`,
        `chaine-temoin-appartement-${yesterdayTs}`,
        'session-quiz-quelconque',
        'chaine-sans-horodatage',
      ],
    };
    expect(countChaineSessionsOnDay(ledger, '2026-12-24')).toBe(2);
    expect(countChaineSessionsOnDay(ledger, '2026-12-23')).toBe(1);
    expect(countChaineSessionsOnDay(ledger, '2026-12-22')).toBe(0);
  });

  it('une session de chaîne terminée via applySessionOutcomes est comptée le jour même', () => {
    const todayTs = new Date('2026-12-24T10:00:00Z').getTime();
    const result = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: `chaine-temoin-appartement-${todayTs}`,
      day: '2026-12-24',
      outcomes: [
        {
          itemKey: 'chaine:temoin-appartement:q1',
          source: 'chaine',
          pointKey: 'chaine:vol-local-habitation',
          pointLabel: 'Vol dans un local d’habitation',
          label: 'Vol dans un local d’habitation',
          themeLabel: 'Atteintes aux biens',
          ok: true,
        },
      ],
    });
    expect(countChaineSessionsOnDay(result.ledger, '2026-12-24')).toBe(1);
  });

  it('applyChaineProgressToMission : la progression du registre valide la quête serveur, budget inchangé', () => {
    const mission = buildDailyMission({ ...baseInput, examPhase: 'consolider', chaineDisponible: true });
    const avant = mission.quests.find((q) => q.kind === 'chaine');
    expect(avant?.status).toBe('todo');
    const apres = applyChaineProgressToMission(mission, 1);
    const q = apres.quests.find((quest) => quest.kind === 'chaine');
    expect(q?.status).toBe('done');
    expect(q?.progress).toBe(1);
    expect(apres.quests).toHaveLength(mission.quests.length);
    expect(apres.completedCount).toBe(mission.completedCount + 1);
    // Sans quête « chaine », la mission est rendue telle quelle (même référence).
    const sansChaine = buildDailyMission({ ...baseInput, examPhase: 'consolider' });
    expect(applyChaineProgressToMission(sansChaine, 3)).toBe(sansChaine);
    // Progression nulle : aucun changement d’état.
    expect(applyChaineProgressToMission(mission, 0)).toBe(mission);
  });
});
