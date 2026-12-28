'use server';

import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { Database } from '@/libs/supabase/types';

import { isDiagnosticAnswerCorrect } from '../diagnostic-questions';
import type { DiagnosticAnswer, DiagnosticLevel, DiagnosticResult, FormationPhase, PersonalizedPlan } from '../types';

type OnboardingProgressInsert = Database['public']['Tables']['onboarding_progress']['Insert'];
type OnboardingProgressRow = Database['public']['Tables']['onboarding_progress']['Row'];
type OnboardingCompletedOnly = Pick<OnboardingProgressRow, 'completed'>;
type OnboardingPlanPick = Pick<
  OnboardingProgressRow,
  'diagnostic_level' | 'diagnostic_score' | 'generated_plan' | 'strengths' | 'weaknesses'
>;

// Date officielle de l'examen 2027 non publiée : le plan est dimensionné
// par la phase de formation, pas par un compte à rebours inventé.

function calculateDiagnosticLevel(answers: DiagnosticAnswer[]): {
  level: DiagnosticLevel;
  score: number;
  score_percent: number;
} {
  const score = answers.filter((a) => a.correct).length;

  if (score === 5) return { level: 'Expert', score, score_percent: 100 };
  if (score >= 3) return { level: 'Intermédiaire', score, score_percent: Math.round((score / 5) * 100) };
  if (score >= 1) return { level: 'Débutant', score, score_percent: Math.round((score / 5) * 100) };
  return { level: 'Novice', score, score_percent: 0 };
}

function generatePlan(
  formationPhase: FormationPhase,
  weaknesses: string[],
  level: DiagnosticLevel,
): PersonalizedPlan {

  const isHighMastery = level === 'Expert';
  const isLowMastery = level === 'Novice' || level === 'Débutant';
  const isLate = formationPhase === 'late';

  // Étapes du programme personnalisé. Depuis le chantier « date et
  // phase unifiées » (2026-12-28), leurs noms emploient le vocabulaire
  // unique du site (Consolider / Simulations, ceux de la phase du
  // jour) au lieu d'un troisième vocabulaire concurrent (« Consolidation /
  // Révision Intensive / Examen Blanc & Oral »). Les plans déjà stockés
  // en base gardent leurs anciens noms jusqu'à régénération.
  const phases = [];

  // Phase 1 : Fondamentaux (sauf Expert ou J-28)
  if (!isHighMastery && !isLate) {
    const phase1Topics = [];
    if (weaknesses.includes('infractions')) {
      phase1Topics.push({ id: 'fondamentaux_infractions', name: 'Fondamentaux Infractions (vol, recel, violences)' });
    }
    if (weaknesses.includes('procedure')) {
      phase1Topics.push({ id: 'fondamentaux_procedure', name: 'Fondamentaux Procédure (GAV, perquisition)' });
    }
    if (weaknesses.includes('oral')) {
      phase1Topics.push({ id: 'oral_intro', name: "Introduction à l'oral (techniques, posture)" });
    }
    if (phase1Topics.length === 0) {
      phase1Topics.push({ id: 'revision_generale', name: 'Révision générale des fondamentaux' });
    }

    phases.push({
      phase_number: 1,
      name: 'Consolider',
      duration_weeks: isLowMastery ? 3 : 2,
      daily_time_minutes: 30,
      topics: phase1Topics,
    });
  }

  // Phase 2 : Révision intensive
  const phase2Weeks = isHighMastery ? 5 : isLate ? 2 : isLowMastery ? 3 : 3;
  phases.push({
    phase_number: isHighMastery || isLate ? 1 : 2,
    name: 'Révisions intensives',
    duration_weeks: phase2Weeks,
    daily_time_minutes: 45,
    topics: [
      { id: 'infractions', name: '55 Infractions', items_per_week: isLowMastery ? 5 : 8 },
      { id: 'enquetes', name: 'Enquêtes types', frequency: '1 par semaine' },
      { id: 'pv', name: 'Rédaction PV', frequency: '2 fois par semaine' },
    ],
  });

  // Phase 3 : Examen blanc
  phases.push({
    phase_number: phases.length + 1,
    name: 'Simulations et oral',
    duration_weeks: isLate ? 2 : 2,
    daily_time_minutes: 60,
    topics: [
      { id: 'sujets_blancs', name: 'Sujets blancs complets (Épreuves 1, 2, 3)', count: 2 },
      { id: 'oral_prep', name: 'Préparation Oral', sessions: '3 simulations orales' },
    ],
  });

  return { total_weeks: phases.reduce((sum, phase) => sum + phase.duration_weeks, 0), exam_date: null, phases };
}

function buildStrengthsFeedback(answers: DiagnosticAnswer[]): { strengths: string[]; weaknesses_feedback: string[] } {
  const strengths: string[] = [];
  const weaknesses_feedback: string[] = [];

  const byQ = Object.fromEntries(answers.map((a) => [a.question_id, a]));

  if (byQ['q1']?.correct) strengths.push('Durée initiale de GAV : repère acquis');
  else weaknesses_feedback.push('Cadre de la garde à vue (durée initiale) à consolider (Q1)');

  if (byQ['q2']?.correct) strengths.push('Audition en GAV et droits de la personne : à jour');
  else weaknesses_feedback.push('Auditions / assistance de l’avocat en GAV à revoir (Q2)');

  if (byQ['q3']?.correct) strengths.push('Perquisitions en flagrance : vous connaissez l’article clé');
  else weaknesses_feedback.push('Perquisitions et art. 56 CPP à mémoriser (Q3)');

  if (byQ['q4']?.correct) strengths.push('Prolongations de GAV : ordre de grandeur maîtrisé');
  else weaknesses_feedback.push('Durée totale et prolongations de GAV à approfondir (Q4)');

  if (byQ['q5']?.correct) strengths.push('Perquisition au domicile en EP : distinction utile');
  else weaknesses_feedback.push('Perquisitions en enquête préliminaire (JLD) à travailler (Q5)');

  return { strengths, weaknesses_feedback };
}

export async function initializeOnboarding(): Promise<{ ok: boolean; alreadyCompleted: boolean }> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { ok: false, alreadyCompleted: false };

  const { data: existingRaw } = await supabase
    .from('onboarding_progress')
    .select('completed')
    .eq('user_id', user.id)
    .maybeSingle();

  const existing = existingRaw as OnboardingCompletedOnly | null;

  if (existing?.completed) return { ok: true, alreadyCompleted: true };

  if (!existing) {
    await supabase.from('onboarding_progress').insert({ user_id: user.id, stage: 1 });
  }

  return { ok: true, alreadyCompleted: false };
}

/**
 * « Passer pour l'instant » : marque l'onboarding comme terminé sans plan
 * personnalisé, pour ne pas le réimposer à chaque connexion. Le dashboard
 * gère l'absence de plan (getOnboardingPlan renvoie null).
 */
export async function skipOnboarding(): Promise<{ ok: boolean }> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { ok: false };

  const { error } = await supabase
    .from('onboarding_progress')
    .upsert(
      { user_id: user.id, completed: true, completed_at: new Date().toISOString() },
      { onConflict: 'user_id' },
    );

  if (error) {
    console.error('[skipOnboarding]', error);
    return { ok: false };
  }

  return { ok: true };
}

export async function checkOnboardingCompleted(): Promise<boolean> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return true; // pas d'utilisateur → pas d'onboarding à afficher

  const { data: completedRaw } = await supabase
    .from('onboarding_progress')
    .select('completed')
    .eq('user_id', user.id)
    .maybeSingle();

  const completedRow = completedRaw as OnboardingCompletedOnly | null;

  return completedRow?.completed === true;
}

export async function saveOnboardingStage(
  stage: number,
  data: {
    formation_phase?: FormationPhase;
    strengths?: string[];
    weaknesses?: string[];
  },
): Promise<{ ok: boolean }> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { ok: false };

  const row: OnboardingProgressInsert = {
    user_id: user.id,
    stage: stage + 1,
  };
  if (data.formation_phase) row.formation_phase = data.formation_phase;
  if (data.strengths !== undefined) row.strengths = data.strengths;
  if (data.weaknesses !== undefined) row.weaknesses = data.weaknesses;

  const { error } = await supabase.from('onboarding_progress').upsert(row, { onConflict: 'user_id' });

  if (error) {
    console.error('[saveOnboardingStage]', error);
    return { ok: false };
  }

  return { ok: true };
}

export type CompleteDiagnosticResponse = {
  result: DiagnosticResult;
  /** false si session absente ou erreur Supabase — le résultat est quand même calculé côté serveur */
  saved: boolean;
  saveError?: string;
};

export async function completeDiagnostic(
  formationPhase: FormationPhase,
  weaknesses: string[],
  rawAnswers: DiagnosticAnswer[],
): Promise<CompleteDiagnosticResponse> {
  // Justesse recalculée côté serveur depuis la banque du diagnostic :
  // le drapeau `correct` envoyé par le client n'est pas cru.
  const answers = rawAnswers.map((a) => ({
    ...a,
    correct: isDiagnosticAnswerCorrect(a.question_id, a.answer),
  }));
  const levelData = calculateDiagnosticLevel(answers);
  const plan = generatePlan(formationPhase, weaknesses, levelData.level);
  const feedback = buildStrengthsFeedback(answers);

  const result: DiagnosticResult = {
    level: levelData.level,
    score: levelData.score,
    score_percent: levelData.score_percent,
    strengths: feedback.strengths,
    weaknesses_feedback: feedback.weaknesses_feedback,
    plan,
  };

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      result,
      saved: false,
      saveError:
        'Votre plan est calculé mais pas enregistré (session expirée). Reconnectez-vous si besoin, puis utilisez « Réessayer l’enregistrement ».',
    };
  }

  const upsertRow: OnboardingProgressInsert = {
    user_id: user.id,
    formation_phase: formationPhase,
    weaknesses,
    diagnostic_answers: answers,
    diagnostic_level: levelData.level,
    diagnostic_score: levelData.score,
    generated_plan: plan as unknown as Record<string, unknown>,
    stage: 5,
    completed: true,
    completed_at: new Date().toISOString(),
  };

  const { error } = await supabase.from('onboarding_progress').upsert(upsertRow, { onConflict: 'user_id' });

  if (error) {
    console.error('[completeDiagnostic]', error);
    return {
      result,
      saved: false,
      saveError:
        'Enregistrement temporairement indisponible. Votre plan s’affiche ci-dessous — réessayez dans un instant ou via le bouton dédié.',
    };
  }

  return { result, saved: true };
}

export async function getOnboardingPlan(): Promise<DiagnosticResult | null> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: planRaw } = await supabase
    .from('onboarding_progress')
    .select('diagnostic_level, diagnostic_score, generated_plan, strengths, weaknesses')
    .eq('user_id', user.id)
    .maybeSingle();

  const row = planRaw as OnboardingPlanPick | null;

  if (!row?.diagnostic_level) return null;

  return {
    level: row.diagnostic_level,
    score: row.diagnostic_score ?? 0,
    score_percent: Math.round(((row.diagnostic_score ?? 0) / 5) * 100),
    strengths: [],
    weaknesses_feedback: [],
    plan: (row.generated_plan as unknown as PersonalizedPlan) ?? {
      total_weeks: 7,
      exam_date: null,
      phases: [],
    },
  };
}
