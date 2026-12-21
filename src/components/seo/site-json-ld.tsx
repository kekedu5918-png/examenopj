import { APP_NAME } from '@/constants/site';
import { getSiteUrl } from '@/utils/site-url';

/** Description structurée du site (ne pas réduire au slogan générique). */
const SITE_DESCRIPTION =
  'Préparation à l’examen OPJ pour tous les candidats : 168 fiches infractions avec l’essentiel en 5 lignes, 46 fiches fondamentaux, méthodologie des épreuves, quiz et flashcards.';

/** Données structurées : Organization, site Web + recherche, organisation éducative. */
export function SiteJsonLd() {
  const url = getSiteUrl();
  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${url}/#organization`,
        name: APP_NAME,
        url,
        description: SITE_DESCRIPTION,
        inLanguage: 'fr-FR',
        areaServed: 'FR',
        educationalCredentialAwarded: 'Préparation examen OPJ — Police nationale',
        audience: {
          '@type': 'Audience',
          audienceType: 'Gardiens de la paix candidats à l’OPJ',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        name: APP_NAME,
        url,
        description: SITE_DESCRIPTION,
        inLanguage: 'fr-FR',
        publisher: { '@id': `${url}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${url}/infractions?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <script
      type='application/ld+json'
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
