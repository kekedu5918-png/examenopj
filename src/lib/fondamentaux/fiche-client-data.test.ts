import { describe, expect, it } from 'vitest';

import { toFicheClientData } from '@/lib/fondamentaux/fiche-client-data';
import { FICHE_V3_DEMO_DATA } from '@/lib/fondamentaux/fiche-v3-demo-fixture';

describe('toFicheClientData — payload client sans doublons', () => {
  it('retire mémo, définition, piège-bloc, stats, description, tags et plan', () => {
    const client = toFicheClientData(FICHE_V3_DEMO_DATA);
    const payload = JSON.stringify(client);
    expect(payload).not.toContain(FICHE_V3_DEMO_DATA.blocs.memo);
    expect(payload).not.toContain(FICHE_V3_DEMO_DATA.blocs.definition);
    expect(payload).not.toContain(FICHE_V3_DEMO_DATA.blocs.piege);
    expect(payload).not.toContain(FICHE_V3_DEMO_DATA.description);
    expect(client).not.toHaveProperty('stats');
    expect(client).not.toHaveProperty('tags');
    expect(client).not.toHaveProperty('plan');
    // L'essentiel, le point clé, les articles et le schéma restent rendus.
    expect(client.essentiel.quoi).toBe(FICHE_V3_DEMO_DATA.essentiel.quoi);
    expect(client.blocs.pointCle).toBe(FICHE_V3_DEMO_DATA.blocs.pointCle);
    expect(client.articlesCles).toHaveLength(5);
    expect(client.schemaMemo.type).toBe('acronyme');
  });
});
