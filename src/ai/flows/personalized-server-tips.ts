'use server';

/**
 * @fileOverview Personalized Minecraft server setup tips based on user behavior.
 *
 * - personalizedServerTips - A function that provides personalized server setup tips.
 * - PersonalizedServerTipsInput - The input type for the personalizedServerTips function.
 * - PersonalizedServerTipsOutput - The return type for the personalizedServerTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedServerTipsInputSchema = z.object({
  userBehavior: z
    .string()
    .describe(
      `Description of the user website behavior, including pages visited, buttons clicked, and any other relevant actions.
      For example: The user visited the pricing page and clicked on the "Buy Now" button for the Premium plan. They also viewed the FAQ page.`
    ),
});
export type PersonalizedServerTipsInput = z.infer<typeof PersonalizedServerTipsInputSchema>;

const PersonalizedServerTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('An array of personalized Minecraft server setup tips.'),
});
export type PersonalizedServerTipsOutput = z.infer<typeof PersonalizedServerTipsOutputSchema>;

export async function personalizedServerTips(input: PersonalizedServerTipsInput): Promise<PersonalizedServerTipsOutput> {
  return personalizedServerTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedServerTipsPrompt',
  input: {schema: PersonalizedServerTipsInputSchema},
  output: {schema: PersonalizedServerTipsOutputSchema},
  prompt: `You are an expert Minecraft server administrator providing personalized setup tips to users.

  Based on the user's behavior on the website, provide relevant tips to help them quickly configure and optimize their server.

  User Behavior: {{{userBehavior}}}

  Provide the tips as a numbered list.`,
});

const personalizedServerTipsFlow = ai.defineFlow(
  {
    name: 'personalizedServerTipsFlow',
    inputSchema: PersonalizedServerTipsInputSchema,
    outputSchema: PersonalizedServerTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
