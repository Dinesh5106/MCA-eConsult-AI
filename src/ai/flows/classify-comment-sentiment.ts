'use server';

/**
 * @fileOverview A flow for classifying the sentiment of stakeholder comments.
 *
 * - classifyCommentSentiment - A function that classifies the sentiment of a comment.
 * - ClassifyCommentSentimentInput - The input type for the classifyCommentSentiment function.
 * - ClassifyCommentSentimentOutput - The return type for the classifyCommentSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyCommentSentimentInputSchema = z.object({
  commentText: z.string().describe('The text content of the comment to classify.'),
});
export type ClassifyCommentSentimentInput = z.infer<typeof ClassifyCommentSentimentInputSchema>;

const ClassifyCommentSentimentOutputSchema = z.object({
  sentiment: z.enum(['Positive', 'Negative', 'Neutral']).describe('The sentiment of the comment.'),
  confidence: z.number().min(0).max(1).describe('The confidence score of the sentiment classification (0-1).'),
});
export type ClassifyCommentSentimentOutput = z.infer<typeof ClassifyCommentSentimentOutputSchema>;

export async function classifyCommentSentiment(
  input: ClassifyCommentSentimentInput
): Promise<ClassifyCommentSentimentOutput> {
  return classifyCommentSentimentFlow(input);
}

const classifyCommentSentimentPrompt = ai.definePrompt({
  name: 'classifyCommentSentimentPrompt',
  input: {schema: ClassifyCommentSentimentInputSchema},
  output: {schema: ClassifyCommentSentimentOutputSchema},
  prompt: `Classify the sentiment of the following stakeholder comment as Positive, Negative, or Neutral.\n\nComment: {{{commentText}}}\n\nOutput sentiment and confidence score. Confidence should be a value between 0 and 1.
`,
});

const classifyCommentSentimentFlow = ai.defineFlow(
  {
    name: 'classifyCommentSentimentFlow',
    inputSchema: ClassifyCommentSentimentInputSchema,
    outputSchema: ClassifyCommentSentimentOutputSchema,
  },
  async input => {
    const {output} = await classifyCommentSentimentPrompt(input);
    return output!;
  }
);
