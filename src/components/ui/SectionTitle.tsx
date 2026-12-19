'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { cn } from '@/utils/cn';

type SectionTitleProps = {
  badge: string;
  badgeClassName?: string;
  title: string;
  /** Si true, titre en accent rouge (au lieu de l'encre) */
  titleGradient?: boolean;
  /** Taille du titre : plus imposante pour les sections hero marketing */
  size?: 'default' | 'display';
  subtitle?: string;
  className?: string;
  titleId?: string;
  /** Niveau de titre sémantique (ex. h1 sur une page article) */
  titleAs?: 'h1' | 'h2';
};

const easeOut = [0.21, 0.47, 0.32, 0.98] as const;

export function SectionTitle({
  badge,
  badgeClassName,
  title,
  titleGradient,
  size = 'default',
  subtitle,
  className,
  titleId,
  titleAs = 'h2',
}: SectionTitleProps) {
  const shouldReduceMotion = useReducedMotion();
  const TitleTag = titleAs;

  return (
    <motion.div
      className={cn('space-y-4', className)}
      initial={false}
      {...(!shouldReduceMotion
        ? {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: '-40px' },
            transition: { duration: 0.55, ease: easeOut },
          }
        : {})}
    >
      {/* Badge éditorial : filet fin, accent unique */}
      <span
        className={cn(
          'inline-flex items-center gap-2 rounded-sm border border-ij-border bg-ij-surface px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ij-text-muted',
          badgeClassName,
        )}
      >
        <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-ij-accent' aria-hidden />
        {badge}
      </span>

      <TitleTag
        id={titleId}
        className={cn(
          'font-ij-display font-semibold tracking-tight text-ij-text',
          size === 'display' ? 'text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.12]' : 'text-3xl md:text-4xl',
          titleGradient ? 'text-ij-accent' : 'text-ij-text',
        )}
      >
        {title}
      </TitleTag>

      {subtitle ? (
        <p className='max-w-2xl text-base leading-relaxed text-ij-text-muted md:text-lg'>{subtitle}</p>
      ) : null}
    </motion.div>
  );
}
