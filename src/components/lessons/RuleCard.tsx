'use client';

import { motion } from 'framer-motion';
import { Check, type LucideIcon,X, Zap } from 'lucide-react';

import { cn } from '@/utils/cn';

export type RuleCardType = 'allowed' | 'forbidden' | 'conditional';

export interface RuleCardProps {
  type: RuleCardType;
  title: string;
  description: string;
  condition?: string;
  article?: string;
  className?: string;
}

const typeStyles: Record<
  RuleCardType,
  { box: string; icon: LucideIcon; iconWrap: string; label: string }
> = {
  allowed: {
    box: 'border-ij-success/60 bg-ij-success/10 ',
    icon: Check,
    iconWrap: 'bg-ij-success/20 text-ij-success ',
    label: 'Autorisé',
  },
  forbidden: {
    box: 'border-ij-danger/60 bg-ij-danger/10 ',
    icon: X,
    iconWrap: 'bg-ij-danger/20 text-ij-danger ',
    label: 'Interdit',
  },
  conditional: {
    box: 'border-ij-warning/60 bg-ij-warning/10 ',
    icon: Zap,
    iconWrap: 'bg-ij-warning/20 text-ij-warning ',
    label: 'Conditionnel',
  },
};

export function RuleCard({ type, title, description, condition, article, className }: RuleCardProps) {
  const styles = typeStyles[type];
  const Icon = styles.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'rounded-xl border-2 p-4 shadow-sm',
        styles.box,
        className,
      )}
    >
      <div className='flex gap-3'>
        <div
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
            styles.iconWrap,
          )}
          aria-hidden
        >
          <Icon className='h-5 w-5 stroke-[2.5]' />
        </div>
        <div className='min-w-0 flex-1 space-y-2'>
          <div className='flex flex-wrap items-center gap-2'>
            <span className='text-[10px] font-semibold uppercase tracking-wide text-ds-text-muted'>
              {styles.label}
            </span>
            {article ? (
              <span className='rounded-md bg-ds-bg-elevated px-1.5 py-0.5 text-[10px] font-medium text-ds-text-muted'>
                {article}
              </span>
            ) : null}
          </div>
          <h3 className='text-sm font-semibold leading-snug text-ds-text-primary'>{title}</h3>
          <p className='text-sm leading-relaxed text-ds-text-muted'>{description}</p>
          {condition ? (
            <p className='rounded-lg border border-ds-border bg-ds-bg-primary/50 px-3 py-2 text-xs italic text-ds-text-primary '>
              <span className='font-medium not-italic text-ij-warning '>
                Condition :{' '}
              </span>
              {condition}
            </p>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function ExampleUsage() {
  return (
    <div className='flex max-w-lg flex-col gap-4'>
      <RuleCard
        type='allowed'
        title='Perquisition de jour'
        description='Perquisition autorisée de 6h à 21h sans autorisation spéciale du juge.'
        article='Art. 59 CPP'
      />
      <RuleCard
        type='forbidden'
        title='Perquisition nocturne'
        description='Perquisition nocturne interdite sauf autorisation du juge des libertés.'
        article='Art. 59 CPP'
      />
      <RuleCard
        type='conditional'
        title='Audition sans avocat'
        description='Possibilité d’auditionner sans la présence de l’avocat dans des hypothèses encadrées.'
        condition='Urgence caractérisée et dérogation stricte au principe.'
        article='Art. 63-4 CPP'
      />
    </div>
  );
}
