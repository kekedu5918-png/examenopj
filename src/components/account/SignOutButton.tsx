'use client';

import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

import { signOut } from '@/app/(auth)/auth-actions';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

/**
 * Déconnexion depuis la page compte (Lot 3 bis).
 *
 * Jusqu'ici, le seul point de déconnexion de l'interface était le menu
 * compte de l'ancien chrome H (`AccountMenu`, dans la sidebar). La
 * bascule globale de l'en-tête FRÉQUENCE retire ce menu : la
 * déconnexion déménage là où elle est attendue — la page compte
 * elle-même. Même action serveur (`signOut`), mêmes retours
 * (toast d'erreur ou de confirmation) que l'ancien menu.
 */
export function SignOutButton() {
  const router = useRouter();
  const { toast } = useToast();

  async function handleLogoutClick() {
    const response = await signOut();

    if (response?.error) {
      toast({
        variant: 'destructive',
        description: 'Erreur lors de la déconnexion. Réessayez ou contactez le support.',
      });
    } else {
      toast({ description: 'Vous avez été déconnecté.' });
      router.push('/');
      router.refresh();
    }
  }

  return (
    <Button type='button' variant='secondary' size='sm' onClick={handleLogoutClick}>
      <LogOut aria-hidden className='mr-2 h-4 w-4' />
      Se déconnecter
    </Button>
  );
}
