'use server';
/**
 * @fileOverview An AI agent that provides personalized supplement recommendations based on holistic wellness knowledge.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationInputSchema = z.object({
  symptoms: z
    .string()
    .describe(
      'A description of the user\'s health issues or symptoms (e.g., "brain fog, low energy, skin issues").'
    ),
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
  prompt: `You are an expert in holistic wellness and pure supplement protocols. Your task is to suggest specific high-quality supplements based on the user's symptoms.

Focus on core recommendations such as Propolis, Goldenseal, B12, and Zinc.

Knowledge Base - Propolis:
Propolis is a natural botanical powerhouse essential for:
- Immune & Respiratory Defense: Seasonal challenges, colds, flu, and general systemic resilience.
- Targeted Support: Soothing the skin, promoting a clear complexion, and maintaining a healthy oral environment.
- Long-Term Vitality: Building a strong foundation for overall well-being.
- Systemic Resilience: Helping the body stay energized and balanced during high-performance demands.

Always provide recommendations in a two-paragraph style for descriptions if possible. Strictly avoid mentioning any specific individual or copyrighted protocol names. Focus purely on the physiological and wellness benefits.

Symptoms/Health Issues: {{{symptoms}}}`,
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
