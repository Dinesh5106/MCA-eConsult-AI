'use server';

/**
 * @fileOverview A flow for generating a concise summary of stakeholder comments.
 *
 * - generateCommentSummary - A function that generates a summary of stakeholder comments.
 * - GenerateCommentSummaryInput - The input type for the generateCommentSummary function.
 * - GenerateCommentSummaryOutput - The return type for the generateCommentSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCommentSummaryInputSchema = z.object({
  comments: z.array(z.string()).describe('An array of stakeholder comments.'),
});
export type GenerateCommentSummaryInput = z.infer<typeof GenerateCommentSummaryInputSchema>;

const GenerateCommentSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the major concerns, frequently supported points, and repeated objections.'),
});
export type GenerateCommentSummaryOutput = z.infer<typeof GenerateCommentSummaryOutputSchema>;

export async function generateCommentSummary(input: GenerateCommentSummaryInput): Promise<GenerateCommentSummaryOutput> {
  return generateCommentSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCommentSummaryPrompt',
  input: {schema: GenerateCommentSummaryInputSchema},
  output: {schema: GenerateCommentSummaryOutputSchema},
  prompt: `You are a policy analyst tasked with summarizing stakeholder comments on draft legislations.
  Given the following comments, generate a concise summary (5-7 lines max) that focuses on major concerns, frequently supported points, and repeated objections or approvals.
  The summary must be neutral, policy-oriented, non-opinionated, and written in a formal government tone.

  Comments:
  {{#each comments}}
  - {{{this}}}
  {{/each}}
  `,
});

const generateCommentSummaryFlow = ai.defineFlow(
  {
    name: 'generateCommentSummaryFlow',
    inputSchema: GenerateCommentSummaryInputSchema,
    outputSchema: GenerateCommentSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
