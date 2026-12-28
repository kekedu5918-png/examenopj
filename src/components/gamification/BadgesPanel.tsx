import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { BadgeData } from '@/features/gamification/controllers/get-gamification-data';
import { cn } from '@/utils/cn';

function BadgeItem({ badge }: { badge: BadgeData }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition-all',
        badge.earned
          ? 'border-ij-warning/50 bg-ij-warning/20'
          : 'border-ij-border bg-ij-surface/40 opacity-60',
      )}
    >
      <span className={cn('text-2xl', !badge.earned && 'grayscale')}>{badge.icon}</span>
      <p className={cn('text-xs font-semibold', badge.earned ? 'text-ij-warning' : 'text-ij-text-muted')}>
        {badge.name}
      </p>
      {badge.earned ? (
        <p className='text-[10px] text-ij-text-muted'>
          {badge.earnedAt ? new Date(badge.earnedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : 'Gagné'}
        </p>
      ) : (
        <div className='w-full'>
          <div className='mb-0.5 flex justify-between text-[10px] text-ij-text-muted'>
            <span>{badge.progress}</span>
            <span>{badge.target}</span>
          </div>
          <div className='h-1 w-full overflow-hidden rounded-full bg-ij-surface'>
            <div
              className='h-full w-full origin-left rounded-full bg-ij-accent transition-transform'
              style={{ transform: `scaleX(${badge.progressPercent / 100})` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function BadgesPanel({ badges }: { badges: BadgeData[] }) {
  const earned = badges.filter((b) => b.earned);
  const inProgress = badges.filter((b) => !b.earned);

  return (
    <Card className='border border-ij-warning/20 bg-ij-surface'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-ij-text'>🏆 Badges</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        {earned.length > 0 && (
          <div>
            <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-ij-warning'>
              Déverrouillés ({earned.length})
            </p>
            <div className='grid grid-cols-3 gap-2 sm:grid-cols-4'>
              {earned.map((b) => (
                <BadgeItem key={b.id} badge={b} />
              ))}
            </div>
          </div>
        )}

        {inProgress.length > 0 && (
          <div>
            <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-ij-text-muted'>
              En cours ({inProgress.length})
            </p>
            <div className='grid grid-cols-3 gap-2 sm:grid-cols-4'>
              {inProgress.map((b) => (
                <BadgeItem key={b.id} badge={b} />
              ))}
            </div>
          </div>
        )}

        {earned.length === 0 && inProgress.length === 0 && (
          <p className='text-sm text-ij-text-muted'>
            Complétez votre premier quiz pour débloquer des badges !
          </p>
        )}
      </CardContent>
    </Card>
  );
}
