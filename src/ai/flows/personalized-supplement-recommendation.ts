
'use server';
/**
 * @fileOverview An AI agent that provides personalized supplement recommendations based on holistic wellness protocols.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationInputSchema = z.object({
  symptoms: z
    .string()
    .describe(
      'A description of the user\'s health issues or symptoms (e.g., "brain fog, low energy, skin issues").'
    ),
  focusArea: z
    .string()
    .optional()
    .describe('Specific focus like "Neurological", "Liver", or "Immune".'),
});
export type PersonalizedRecommendationInput = z.infer<
  typeof PersonalizedRecommendationInputSchema
>;

const PersonalizedRecommendationOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        name: z.string().describe('The name of the recommended wellness supplement.'),
        reason:
          z.string().describe('Why this is helpful specifically for the symptoms described based on holistic wellness knowledge.'),
        dosageNote: z.string().describe('A general note about starting slowly or typical protocol advice.'),
        benefits: z.array(z.string()),
      })
    )
    .describe('A list of personalized wellness supplement recommendations.'),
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
  prompt: `You are an expert in holistic wellness and supplement protocols. Your task is to suggest specific high-quality supplements based on the user's symptoms.

Focus on core bioavailable recommendations like Liquid B12 (Adeno/Cyano), Zinc Sulfate, Lemon Balm, Cat's Claw, Spirulina, Micro-C, etc.
Explain the specific physical benefit for the symptom mentioned (e.g., B12 for the nervous system, Zinc for the liver/immune).

Always advise starting slowly and consulting with a health professional.

Symptoms/Health Issues: {{{symptoms}}}
{{#if focusArea}}Focus Area: {{{focusArea}}}{{/if}}`,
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
