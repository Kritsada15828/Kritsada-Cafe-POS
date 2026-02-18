'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting add-ons or complementary items
 * based on the current items in a customer's cart in a cafe POS system.
 *
 * - suggestAddons - The main function to call for add-on suggestions.
 * - SuggestAddonsInput - The input type for the suggestAddons function.
 * - SuggestAddonsOutput - The return type for the suggestAddons function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CartItemSchema = z.object({
  name: z.string().describe('The name of the item in the cart.'),
  quantity: z.number().int().min(1).describe('The quantity of the item in the cart.'),
});

const SuggestAddonsInputSchema = z.object({
  cartItems: z.array(CartItemSchema).describe('A list of items currently in the customer\'s cart.'),
});
export type SuggestAddonsInput = z.infer<typeof SuggestAddonsInputSchema>;

const SuggestedAddonSchema = z.object({
  name: z.string().describe('The name of the suggested add-on or complementary item.'),
  reason: z.string().describe('A brief reason why this item is a good suggestion based on the current cart items.'),
});

const SuggestAddonsOutputSchema = z.object({
  suggestions: z.array(SuggestedAddonSchema).describe('A list of suggested add-ons.'),
});
export type SuggestAddonsOutput = z.infer<typeof SuggestAddonsOutputSchema>;

export async function suggestAddons(input: SuggestAddonsInput): Promise<SuggestAddonsOutput> {
  return suggestAddonsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAddonsPrompt',
  input: {schema: SuggestAddonsInputSchema},
  output: {schema: SuggestAddonsOutputSchema},
  prompt: `You are a helpful cafe assistant. Based on the customer\'s current order, suggest relevant add-ons or complementary items that would enhance their experience or increase the sale. Provide a brief reason for each suggestion.

Only suggest items that are appropriate for a cafe setting (e.g., pastries, drinks, syrups, extra shots, snacks).
Do not suggest more than 3 items.

Current Cart Items:
{{#each cartItems}}
- {{name}} (x{{quantity}})
{{/each}}

Suggestions:`,
});

const suggestAddonsFlow = ai.defineFlow(
  {
    name: 'suggestAddonsFlow',
    inputSchema: SuggestAddonsInputSchema,
    outputSchema: SuggestAddonsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
