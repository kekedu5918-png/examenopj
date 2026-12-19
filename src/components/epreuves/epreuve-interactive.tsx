'use client';

import { motion } from 'framer-motion';
import type { ComponentProps, ReactNode } from 'react';

import { Button } from '@/components/ui/button';

/**
 * Primitives interactives des pages épreuves (Premium).
 *
 * Ces composants ne contiennent aucun texte de méthodologie : le contenu est
 * rendu côté serveur et transmis en `children` / props sérialisables, donc il
 * n'apparaît pas dans les bundles JS publics. Ne jamais y ajouter de contenu
 * pédagogique en dur.
 */

export function MotionHeader(props: ComponentProps<typeof motion.header>) {
  return <motion.header {...props} />;
}

export function MotionNav(props: ComponentProps<typeof motion.nav>) {
  return <motion.nav {...props} />;
}

export function MotionSpan(props: ComponentProps<typeof motion.span>) {
  return <motion.span {...props} />;
}

export function MotionH1(props: ComponentProps<typeof motion.h1>) {
  return <motion.h1 {...props} />;
}

export function MotionP(props: ComponentProps<typeof motion.p>) {
  return <motion.p {...props} />;
}

export function MotionDiv(props: ComponentProps<typeof motion.div>) {
  return <motion.div {...props} />;
}

export function MotionSection(props: ComponentProps<typeof motion.section>) {
  return <motion.section {...props} />;
}

/** Bouton qui fait défiler vers une ancre de la page ; libellé fourni par le serveur. */
export function ScrollToButton({
  targetId,
  className,
  children,
}: {
  targetId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Button
      type='button'
      variant='outline'
      className={className}
      onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
    >
      {children}
    </Button>
  );
}
