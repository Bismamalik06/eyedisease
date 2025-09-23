'use server';

/**
 * @fileOverview A retinal eye disease detection AI agent.
 *
 * - aiDiseaseDetection - A function that handles the disease detection process.
 * - AiDiseaseDetectionInput - The input type for the aiDiseaseDetection function.
 * - AiDiseaseDetectionOutput - The return type for the aiDiseaseDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiDiseaseDetectionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A retinal scan image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiDiseaseDetectionInput = z.infer<typeof AiDiseaseDetectionInputSchema>;

const AiDiseaseDetectionOutputSchema = z.object({
  detectedConditions: z.array(
    z.object({
      condition: z.string().describe('The name of the detected eye disease condition.'),
      confidenceScore: z.number().describe('The confidence score of the detection (0-1).'),
    })
  ).describe('A list of detected eye disease conditions and their confidence scores.'),
});
export type AiDiseaseDetectionOutput = z.infer<typeof AiDiseaseDetectionOutputSchema>;

export async function aiDiseaseDetection(input: AiDiseaseDetectionInput): Promise<AiDiseaseDetectionOutput> {
  return aiDiseaseDetectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDiseaseDetectionPrompt',
  input: {schema: AiDiseaseDetectionInputSchema},
  output: {schema: AiDiseaseDetectionOutputSchema},
  prompt: `You are an expert ophthalmologist specializing in diagnosing retinal eye diseases.

You will analyze the provided retinal scan image and identify potential eye diseases, providing a confidence score for each detection.

Analyze the following retinal scan image for potential eye diseases:

Image: {{media url=photoDataUri}}

Conditions to detect: Diabetic Retinopathy, Glaucoma, Macular Degeneration, Cataracts.

Ensure that the detectedConditions array in the output only contains entries for the conditions that you detect in the image. If no conditions are detected, the detectedConditions array should be empty.

Output the detected conditions and their confidence scores.
`,
});

const aiDiseaseDetectionFlow = ai.defineFlow(
  {
    name: 'aiDiseaseDetectionFlow',
    inputSchema: AiDiseaseDetectionInputSchema,
    outputSchema: AiDiseaseDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
