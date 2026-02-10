import { config } from 'dotenv';
config();

import '@/ai/flows/classify-comment-sentiment.ts';
import '@/ai/flows/analyze-stakeholder-comments.ts';
import '@/ai/flows/generate-comment-summary.ts';