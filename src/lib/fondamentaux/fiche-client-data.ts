import type { FicheFrontmatterV3 } from '@/lib/fondamentaux/fiche-frontmatter-v3';

/**
 * Projection client d'une fiche : seuls les champs réellement rendus par
 * FichePremium traversent vers le navigateur. Hors payload, car doublons
 * de l'essentiel ou jamais rendus : description (doublon Quoi, reste en
 * méta SEO côté serveur), stats (chiffres déjà dans l'essentiel), blocs
 * définition (doublon Quoi) et piège (doublon ligne Piège), champ mémo,
 * tags, plan et date de mise à jour. Le frontmatter complet reste la
 * source serveur (auto-test, recherche).
 */
export type FicheClientData = Omit<
  FicheFrontmatterV3,
  'description' | 'tags' | 'derniereMiseAJour' | 'stats' | 'blocs' | 'plan'
> & {
  blocs: Pick<FicheFrontmatterV3['blocs'], 'pointCle'>;
};

export function toFicheClientData(data: FicheFrontmatterV3): FicheClientData {
  return {
    title: data.title,
    chapitre: data.chapitre,
    partie: data.partie,
    loi2025: data.loi2025,
    articlesCles: data.articlesCles,
    schemaMemo: data.schemaMemo,
    essentiel: data.essentiel,
    blocs: { pointCle: data.blocs.pointCle },
    ...(data.timeline ? { timeline: data.timeline } : {}),
  };
}
