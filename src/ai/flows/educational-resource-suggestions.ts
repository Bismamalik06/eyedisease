'use server';

/**
 * @fileOverview An AI agent that suggests educational resources related to detected eye conditions.
 *
 * - suggestEducationalResources - A function that suggests educational resources based on detected eye conditions.
 * - SuggestEducationalResourcesInput - The input type for the suggestEducationalResources function.
 * - SuggestEducationalResourcesOutput - The return type for the suggestEducationalResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestEducationalResourcesInputSchema = z.object({
  eyeCondition: z.string().describe('The detected eye condition to find educational resources for.'),
});
export type SuggestEducationalResourcesInput = z.infer<typeof SuggestEducationalResourcesInputSchema>;

const SuggestEducationalResourcesOutputSchema = z.object({
  resources: z
    .array(z.string())
    .describe('An array of educational resource URLs related to the eye condition.'),
});
export type SuggestEducationalResourcesOutput = z.infer<typeof SuggestEducationalResourcesOutputSchema>;

export async function suggestEducationalResources(
  input: SuggestEducationalResourcesInput
): Promise<SuggestEducationalResourcesOutput> {
  return suggestEducationalResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEducationalResourcesPrompt',
  input: {schema: SuggestEducationalResourcesInputSchema},
  output: {schema: SuggestEducationalResourcesOutputSchema},
  prompt: `You are an AI assistant that provides educational resources related to eye conditions.

  Given the eye condition: {{{eyeCondition}}},
  suggest a list of relevant and helpful educational resource URLs. 
  Make sure the resources are reputable and provide accurate information.

  Return the resources as a JSON array of URLs.`,
});

const suggestEducationalResourcesFlow = ai.defineFlow(
  {
    name: 'suggestEducationalResourcesFlow',
    inputSchema: SuggestEducationalResourcesInputSchema,
    outputSchema: SuggestEducationalResourcesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
