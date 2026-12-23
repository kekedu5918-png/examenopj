import type { AuthError } from '@supabase/supabase-js';

/**
 * Message utilisateur toujours en français pour les erreurs Supabase Auth.
 * Le message technique d'origine (souvent en anglais) n'est jamais affiché :
 * tout cas non reconnu retombe sur un message générique français.
 */
export function describeAuthError(error: AuthError): string {
  const code = error.code ?? '';
  const msg = (error.message || '').toLowerCase();

  if (code === 'email_not_confirmed' || msg.includes('email not confirmed')) {
    return 'Confirme ton adresse e-mail via le lien reçu avant de te connecter. Tu peux demander un nouvel envoi ci-dessous.';
  }
  if (code === 'invalid_credentials' || msg.includes('invalid login credentials')) {
    return 'E-mail ou mot de passe incorrect. Si tu viens de t’inscrire, ouvre d’abord le lien de confirmation reçu par e-mail.';
  }
  if (
    code === 'user_already_exists' ||
    code === 'email_exists' ||
    msg.includes('user already registered') ||
    msg.includes('already been registered') ||
    msg.includes('already exists')
  ) {
    return 'Un compte existe déjà avec cet e-mail. Essaie de te connecter, ou demande un nouveau mot de passe si tu l’as oublié.';
  }
  if (code === 'weak_password' || (msg.includes('password') && msg.includes('least'))) {
    return 'Mot de passe trop faible : choisis-en un plus long (6 caractères minimum).';
  }
  if (code === 'same_password' || msg.includes('same as the old password')) {
    return 'Le nouveau mot de passe doit être différent de l’ancien.';
  }
  if (
    code === 'over_email_send_rate_limit' ||
    code === 'over_request_rate_limit' ||
    msg.includes('rate limit') ||
    msg.includes('too many requests') ||
    msg.includes('for security purposes')
  ) {
    return 'Trop de tentatives en peu de temps. Patiente une minute puis réessaie.';
  }
  if (
    code === 'validation_failed' ||
    code === 'email_address_invalid' ||
    msg.includes('invalid email') ||
    msg.includes('unable to validate email')
  ) {
    return 'Cette adresse e-mail semble invalide. Vérifie-la puis réessaie.';
  }
  if (code === 'otp_expired' || msg.includes('expired') || msg.includes('invalid token')) {
    return 'Ce lien est expiré ou déjà utilisé. Demande-en un nouveau.';
  }
  if (code === 'signup_disabled' || msg.includes('signups not allowed')) {
    return 'Les inscriptions sont momentanément fermées. Réessaie un peu plus tard.';
  }
  if (msg.includes('redirect') && msg.includes('url')) {
    return 'Connexion interrompue par un problème de redirection. Réessaie, ou contacte-nous si ça persiste.';
  }
  if (msg.includes('fetch') || msg.includes('network')) {
    return 'Connexion au serveur impossible. Vérifie ta connexion internet puis réessaie.';
  }

  return 'Une erreur est survenue. Réessaie dans un instant ; si ça persiste, contacte-nous.';
}

/** Vrai si l'erreur vient d'un e-mail non confirmé (afficher le renvoi de lien). */
export function isEmailNotConfirmedError(error: AuthError): boolean {
  return (
    error.code === 'email_not_confirmed' ||
    (error.message || '').toLowerCase().includes('email not confirmed')
  );
}
