/** Dégradés distincts par numéro de fascicule F01–F15 (cercle module). */
export const MODULE_NUM_GRADIENTS: readonly string[] = [
  'from-ij-accent to-ij-accent', // F01 bleu
  'from-ij-accent to-ij-accent', // F02 violet
  'from-ij-accent to-ij-accent-soft', // F03 orange
  'from-ij-accent to-ij-accent', // F04 émeraude
  'from-ij-accent to-ij-accent', // F05 rouge
  'from-ij-accent to-ij-accent', // F06 ciel / indigo
  'from-ij-accent to-ij-accent', // mauve / cyan
  'from-ij-accent to-ij-accent', // ambre / rose
  'from-ij-accent to-ij-accent-soft', // bleu / lavande
  'from-ij-accent to-ij-accent', // teal / lime
  'from-ij-accent to-ij-accent', // rose / orange
  'from-ij-accent to-ij-accent', // indigo / cyan
  'from-ij-accent to-ij-accent-soft', // brun / jaune
  'from-ij-accent-soft to-ij-accent', // vert
  'from-ij-accent to-ij-accent', // fuchsia / violet
];

export function getModuleNumGradient(numero: number): string {
  const i = Math.max(0, Math.min(MODULE_NUM_GRADIENTS.length - 1, numero - 1));
  return MODULE_NUM_GRADIENTS[i] ?? MODULE_NUM_GRADIENTS[0]!;
}
