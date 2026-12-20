import Link from 'next/link';

import { AccountDashboardSection } from '@/components/account/AccountDashboardSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { themeShortLabel } from '@/data/fascicules-list';
import { getQuestionsPage } from '@/features/examenopj/controllers/get-dashboard-data';

type Props = {
  searchParams?: {
    page?: string;
    q?: string;
    difficulte?: string;
  };
};

function formatPedagogicalSource(raw: string | null): string {
  if (!raw?.trim()) return 'Thème du programme';
  // La base peut contenir un code interne seul (« F03 ») ou noyé dans un
  // libellé (« Fascicule F03 … ») : on n'affiche que le thème candidat.
  const m = raw.match(/\bF(\d{1,2})\b/i);
  if (m) return themeShortLabel(Number(m[1]));
  const cleaned = raw
    .replace(/\bfascicules?\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s—–-]+|[\s—–-]+$/g, '')
    .trim();
  return cleaned || 'Thème du programme';
}

export default async function InfractionsPage({ searchParams }: Props) {
  const page = Math.max(Number(searchParams?.page ?? '1') || 1, 1);
  const q = searchParams?.q?.trim() || '';
  const difficulte = searchParams?.difficulte?.trim() || '';
  const pageSize = 12;
  const { data: questions, total } = await getQuestionsPage({ page, pageSize, query: q, difficulte });
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return (
    <AccountDashboardSection>
      <h1 className='text-2xl font-bold text-ds-text-primary '>Mes infractions</h1>
      <p className='text-ds-text-muted '>Questions issues du référentiel importé en base Supabase.</p>
      <form className='grid gap-3 rounded-lg border border-ds-border bg-ds-bg-elevated p-4   md:grid-cols-3'>
        <input
          name='q'
          defaultValue={q}
          placeholder='Rechercher une question...'
          className='rounded-md border border-ds-border bg-ds-bg-primary px-3 py-2 text-sm text-ds-text-primary'
        />
        <select
          name='difficulte'
          defaultValue={difficulte}
          className='rounded-md border border-ds-border bg-ds-bg-primary px-3 py-2 text-sm text-ds-text-primary'
        >
          <option value=''>Toutes difficultes</option>
          <option value='facile'>Facile</option>
          <option value='moyen'>Moyen</option>
          <option value='difficile'>Difficile</option>
        </select>
        <Button type='submit' className='bg-ij-accent hover:bg-ij-accent'>
          Filtrer
        </Button>
      </form>
      <div className='grid gap-4 md:grid-cols-2'>
        {questions.map((item) => (
          <Card key={item.id} className='border-l-4 border-ij-accent bg-ds-bg-elevated '>
            <CardHeader>
              <CardTitle className='text-ds-text-primary '>{item.question}</CardTitle>
              <CardDescription className='text-ds-text-muted '>
                Repère : {formatPedagogicalSource(item.source_fascicule)} {item.article_ref ? `— ${item.article_ref}` : ''}
              </CardDescription>
            </CardHeader>
            <CardContent className='text-sm text-ds-text-primary '>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className='flex items-center justify-between rounded-lg border border-ds-border bg-ds-bg-elevated p-4'>
        <span className='text-sm text-ds-text-muted '>
          Page {page} / {totalPages} ({total} resultats)
        </span>
        <div className='flex gap-2'>
          {page <= 1 ? (
            <Button variant='secondary' disabled>
              Precedent
            </Button>
          ) : (
            <Button asChild variant='secondary'>
              <Link href={`/dashboard/infractions?page=${Math.max(page - 1, 1)}&q=${encodeURIComponent(q)}&difficulte=${encodeURIComponent(difficulte)}`}>
                Precedent
              </Link>
            </Button>
          )}
          {page >= totalPages ? (
            <Button variant='secondary' disabled>
              Suivant
            </Button>
          ) : (
            <Button asChild variant='secondary'>
              <Link href={`/dashboard/infractions?page=${Math.min(page + 1, totalPages)}&q=${encodeURIComponent(q)}&difficulte=${encodeURIComponent(difficulte)}`}>
                Suivant
              </Link>
            </Button>
          )}
        </div>
      </div>
    </AccountDashboardSection>
  );
}
