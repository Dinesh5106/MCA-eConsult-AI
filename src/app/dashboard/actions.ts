'use server';

import { analyzeStakeholderComments } from '@/ai/flows/analyze-stakeholder-comments';
import type { AnalyzeStakeholderCommentsOutput } from '@/ai/flows/analyze-stakeholder-comments';
import { z } from 'zod';

const FormSchema = z.object({
  comments: z.string().min(50, 'Please provide at least 50 characters of comments for a meaningful analysis.'),
});

export interface State {
  message?: string | null;
  data?: AnalyzeStakeholderCommentsOutput | null;
  error?: boolean;
};

export async function analyzeComments(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    comments: formData.get('comments'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.comments?.join(', ') || "Validation failed.",
      error: true,
      data: null,
    };
  }
  
  try {
    const result = await analyzeStakeholderComments({ comments: validatedFields.data.comments });
    if (!result) {
        return {
            message: 'AI analysis returned no result. Please check the input or try again.',
            error: true,
            data: null,
        }
    }
    return {
      message: 'Analysis successful.',
      data: result,
      error: false,
    };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return {
      message: `An error occurred during analysis: ${errorMessage}`,
      error: true,
      data: null,
    };
  }
}
