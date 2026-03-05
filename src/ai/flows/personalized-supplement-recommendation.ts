'use server';
/**
 * @fileOverview An AI agent that provides personalized supplement recommendations.
 *
 * - personalizedRecommendation - A function that handles the personalized supplement recommendation process.
 * - PersonalizedRecommendationInput - The input type for the personalizedRecommendation function.
 * - PersonalizedRecommendationOutput - The return type for the personalizedRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationInputSchema = z.object({
  healthGoals: z
    .string()
    .describe(
      'A comma-separated list of the user\'s health goals (e.g., "muscle gain, improved sleep, better digestion").'
    ),
  healthInterests: z
    .array(z.string())
    .describe(
      'An array of the user\'s health interests or preferred supplement categories (e.g., ["vitamins", "protein", "probiotics"]).'
    )
    .optional(),
});
export type PersonalizedRecommendationInput = z.infer<
  typeof PersonalizedRecommendationInputSchema
>;

const PersonalizedRecommendationOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        name: z.string().describe('The name of the recommended supplement.'),
        description:
          z.string().describe('A brief description of the supplement.'),
        benefits: z
          .array(z.string())
          .describe('A list of key benefits of the supplement.'),
      })
    )
    .describe('A list of personalized supplement recommendations.'),
});
export type PersonalizedRecommendationOutput = z.infer<
  typeof PersonalizedRecommendationOutputSchema
>;

export async function personalizedRecommendation(
  input: PersonalizedRecommendationInput
): Promise<PersonalizedRecommendationOutput> {
  return personalizedRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSupplementRecommendationPrompt',
  input: {schema: PersonalizedRecommendationInputSchema},
  output: {schema: PersonalizedRecommendationOutputSchema},
  prompt: `You are a highly knowledgeable and experienced health and wellness expert specializing in dietary supplements.
Your task is to provide personalized supplement recommendations based on a user's health goals and interests.

Carefully consider the user's health goals and any specified interests to suggest relevant supplements.
For each recommendation, provide the supplement's name, a brief description, and a list of its key benefits.
Ensure your recommendations are practical and align with common wellness practices.

Health Goals: {{{healthGoals}}}
{{#if healthInterests}}
Health Interests: {{#each healthInterests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}`,
});

const personalizedRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationFlow',
    inputSchema: PersonalizedRecommendationInputSchema,
    outputSchema: PersonalizedRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
