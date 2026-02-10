'use server';

/**
 * @fileOverview A flow to analyze stakeholder comments, perform sentiment analysis, generate summaries, and extract keywords.
 *
 * - analyzeStakeholderComments - A function that handles the analysis of stakeholder comments.
 * - AnalyzeStakeholderCommentsInput - The input type for the analyzeStakeholderComments function.
 * - AnalyzeStakeholderCommentsOutput - The return type for the analyzeStakeholderComments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStakeholderCommentsInputSchema = z.object({
  comments: z
    .string()
    .describe('Stakeholder comments, with one comment per line.'),
});
export type AnalyzeStakeholderCommentsInput = z.infer<typeof AnalyzeStakeholderCommentsInputSchema>;

const AnalyzeStakeholderCommentsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the stakeholder comments.'),
  sentimentStats: z.object({
    positive: z.number().describe('Number of positive comments.'),
    neutral: z.number().describe('Number of neutral comments.'),
    negative: z.number().describe('Number of negative comments.'),
  }).describe('Sentiment distribution of the comments.'),
  topKeywords: z.array(z.string()).describe('Top 5 recurring keywords.'),
  commentsWithSentiment: z.array(z.object({
    commentText: z.string(),
    sentiment: z.enum(['Positive', 'Neutral', 'Negative']),
    confidence: z.number(),
  })).describe('List of comments with their sentiment analysis results'),
});
export type AnalyzeStakeholderCommentsOutput = z.infer<typeof AnalyzeStakeholderCommentsOutputSchema>;

export async function analyzeStakeholderComments(input: AnalyzeStakeholderCommentsInput): Promise<AnalyzeStakeholderCommentsOutput> {
  return analyzeStakeholderCommentsFlow(input);
}

const commentSentimentSchema = z.object({
  sentiment: z.enum(['Positive', 'Neutral', 'Negative']).describe('The sentiment of the comment.'),
  confidence: z.number().describe('The confidence score of the sentiment analysis (0-1).'),
});

const analyzeCommentsPrompt = ai.definePrompt({
  name: 'analyzeCommentsPrompt',
  input: {schema: AnalyzeStakeholderCommentsInputSchema},
  output: {schema: z.object({
    summary: z.string(),
    topKeywords: z.array(z.string()),
    commentsWithSentiment: z.array(commentSentimentSchema),
  })},
  prompt: `You are a policy analyst tasked with analyzing stakeholder comments on draft legislations.\n\n  Analyze the following comments to determine the overall sentiment, extract key themes, and identify the top keywords.\n  Comments:\n  {{comments}}\n\n  Instructions:\n  1.  Analyze each comment individually to classify its sentiment as Positive, Negative, or Neutral, along with a confidence score (0-1).\n  2.  Create a concise summary (5-7 lines) of the major concerns, frequently supported points, and repeated objections or approvals expressed in the comments. The summary must be neutral, policy-oriented, non-opinionated, and formal.\n  3.  Identify the top 5 recurring keywords from all comments, excluding stopwords and common filler words. Preserver legal and policy-related terms.\n\n  Output the sentiment analysis results for each comment, the overall summary, and the top 5 keywords in the JSON format.\n  Do not include any additional explanation, only JSON. Output the sentiment confidence as a value from 0 to 1.\n  Ensure that all comments are analyzed, and all instructions are followed.`,
});

const analyzeStakeholderCommentsFlow = ai.defineFlow(
  {
    name: 'analyzeStakeholderCommentsFlow',
    inputSchema: AnalyzeStakeholderCommentsInputSchema,
    outputSchema: AnalyzeStakeholderCommentsOutputSchema,
  },
  async input => {
    const {output} = await analyzeCommentsPrompt(input);

    const sentimentStats = output!.commentsWithSentiment.reduce((acc, comment) => {
      acc[comment.sentiment.toLowerCase()]++;
      return acc;
    }, {positive: 0, neutral: 0, negative: 0});

    return {
      summary: output!.summary,
      topKeywords: output!.topKeywords,
      sentimentStats: {
        positive: sentimentStats.positive,
        neutral: sentimentStats.neutral,
        negative: sentimentStats.negative,
      },
      commentsWithSentiment: output!.commentsWithSentiment.map(c => ({
        commentText: input.comments.split('\n').find((comment, i) => i === output!.commentsWithSentiment.indexOf(c)) || 'N/A',
        sentiment: c.sentiment,
        confidence: c.confidence,
      })),
    };
  }
);
