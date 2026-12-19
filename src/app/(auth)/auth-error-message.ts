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
    return 'Confirmez votre adresse e-mail via le lien reçu avant de vous connecter. Vous pouvez demander un nouvel envoi ci-dessous.';
  }
  if (code === 'invalid_credentials' || msg.includes('invalid login credentials')) {
    return 'E-mail ou mot de passe incorrect. Si vous venez de vous inscrire, ouvrez d’abord le lien de confirmation reçu par e-mail.';
  }
  if (
    code === 'user_already_exists' ||
    code === 'email_exists' ||
    msg.includes('user already registered') ||
    msg.includes('already been registered') ||
    msg.includes('already exists')
  ) {
    return 'Un compte existe déjà avec cet e-mail. Essayez de vous connecter, ou demandez un nouveau mot de passe si vous l’avez oublié.';
  }
  if (code === 'weak_password' || (msg.includes('password') && msg.includes('least'))) {
    return 'Mot de passe trop faible : choisissez-en un plus long (6 caractères minimum).';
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
    return 'Trop de tentatives en peu de temps. Patientez une minute puis réessayez.';
  }
  if (
    code === 'validation_failed' ||
    code === 'email_address_invalid' ||
    msg.includes('invalid email') ||
    msg.includes('unable to validate email')
  ) {
    return 'Cette adresse e-mail semble invalide. Vérifiez-la puis réessayez.';
  }
  if (code === 'otp_expired' || msg.includes('expired') || msg.includes('invalid token')) {
    return 'Ce lien est expiré ou déjà utilisé. Demandez-en un nouveau.';
  }
  if (code === 'signup_disabled' || msg.includes('signups not allowed')) {
    return 'Les inscriptions sont momentanément fermées. Réessayez un peu plus tard.';
  }
  if (msg.includes('redirect') && msg.includes('url')) {
    return 'Connexion interrompue par un problème de redirection. Réessayez, ou contactez-nous si cela persiste.';
  }
  if (msg.includes('fetch') || msg.includes('network')) {
    return 'Connexion au serveur impossible. Vérifiez votre connexion internet puis réessayez.';
  }

  return 'Une erreur est survenue. Réessayez dans un instant ; si cela persiste, contactez-nous.';
}

/** Vrai si l'erreur vient d'un e-mail non confirmé (afficher le renvoi de lien). */
export function isEmailNotConfirmedError(error: AuthError): boolean {
  return (
    error.code === 'email_not_confirmed' ||
    (error.message || '').toLowerCase().includes('email not confirmed')
  );
}
