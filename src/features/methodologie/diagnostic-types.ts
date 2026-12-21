/** Types partagés client/serveur du QCM méthode du diagnostic méthodologie. */

export type MethodeQuestionDTO = {
  id: string;
  text: string;
  options: Array<{ id: string; text: string }>;
  category: 'temps' | 'jour-j' | 'notation';
};

export type MethodeAnswerFeedback = {
  isCorrect: boolean;
  correctId: string;
  explanation: string;
};
