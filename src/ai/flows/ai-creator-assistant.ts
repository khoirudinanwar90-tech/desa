'use server';
/**
 * @fileOverview An AI assistant for generating concise summaries for news articles
 * and drafting official announcement texts for the village website.
 *
 * - aiCreatorAssistant - A function that handles the AI content drafting process.
 * - AICreatorAssistantInput - The input type for the aiCreatorAssistant function.
 * - AICreatorAssistantOutput - The return type for the aiCreatorAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AICreatorAssistantInputSchema = z.object({
  contentType: z
    .enum(['summary', 'announcement'])
    .describe('The type of content to generate: summary for news articles or announcement for official texts.'),
  articleText: z
    .string()
    .optional()
    .describe('The full text of the news article to summarize. Required if contentType is "summary".'),
  announcementPoints: z
    .string()
    .optional()
    .describe('Key points or details for drafting an official announcement. Required if contentType is "announcement".'),
});
export type AICreatorAssistantInput = z.infer<typeof AICreatorAssistantInputSchema>;

const AICreatorAssistantOutputSchema = z.object({
  draftedContent: z
    .string()
    .describe('The AI-generated concise summary or official announcement text.'),
});
export type AICreatorAssistantOutput = z.infer<typeof AICreatorAssistantOutputSchema>;

export async function aiCreatorAssistant(
  input: AICreatorAssistantInput
): Promise<AICreatorAssistantOutput> {
  return aiCreatorAssistantFlow(input);
}

const aiCreatorAssistantPrompt = ai.definePrompt({
  name: 'aiCreatorAssistantPrompt',
  input: { schema: AICreatorAssistantInputSchema },
  output: { schema: AICreatorAssistantOutputSchema },
  prompt:
    '{{#if (eq contentType "summary")}}\n' +
    'You are an AI assistant for a village website. Your task is to generate a concise summary of a news article. The summary should be clear, informative, and no longer than 3-4 sentences. Focus on the main facts and key takeaways.\n\n' +
    'Article: {{{articleText}}}\n' +
    '{{else if (eq contentType "announcement")}}\n' +
    'You are an AI assistant for a village website. Your task is to draft an official announcement based on the provided key points. The announcement should be formal, clear, and engaging. Include a suitable title and structure it appropriately for an official communication.\n\n' +
    'Key points: {{{announcementPoints}}}\n' +
    '{{/if}}',
});

const aiCreatorAssistantFlow = ai.defineFlow(
  {
    name: 'aiCreatorAssistantFlow',
    inputSchema: AICreatorAssistantInputSchema,
    outputSchema: AICreatorAssistantOutputSchema,
  },
  async (input) => {
    if (input.contentType === 'summary' && !input.articleText) {
      throw new Error('articleText is required for content type "summary".');
    }
    if (input.contentType === 'announcement' && !input.announcementPoints) {
      throw new Error('announcementPoints is required for content type "announcement".');
    }

    const { output } = await aiCreatorAssistantPrompt(input);
    return output!;
  }
);
