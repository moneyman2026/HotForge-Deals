'use server';
/**
 * @fileOverview A Genkit flow for automatically discovering, extracting, and formatting product deal information
 * from affiliate partner websites using AI.
 *
 * - automateProductCurator - A function that orchestrates the fetching of a URL and AI-powered extraction of product deals.
 * - AutomatedProductCuratorInput - The input type for the automateProductCurator function.
 * - AutomatedProductCuratorOutput - The return type for the automateProductCurator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// 1. Define Input Schema for the flow
const AutomatedProductCuratorInputSchema = z.object({
  url: z.string().url().describe('The URL of the affiliate partner page to scrape for product deals.'),
  affiliateProgramName: z.string().describe('The name of the affiliate program (e.g., Amazon Associates US).'),
  categoryHint: z.string().optional().describe('A hint about the product category on the page to aid extraction.'),
});
export type AutomatedProductCuratorInput = z.infer<typeof AutomatedProductCuratorInputSchema>;

// 2. Define Output Schema for product deals
const ProductDealSchema = z.object({
  name: z.string().describe('The name of the product.'),
  description: z.string().optional().describe('A brief description of the product.'),
  price: z.number().describe('The current price of the product.'),
  currency: z.string().default('USD').describe('The currency of the product price (e.g., "USD", "BRL").'),
  imageUrl: z.string().url().optional().describe('URL to a high-quality image of the product.'),
  affiliateLink: z.string().url().describe('The direct affiliate link to the product page.'),
  rating: z.number().min(0).max(5).optional().describe('The average user rating of the product, if available (0-5).'),
  oldPrice: z.number().optional().describe('The original price of the product before discount, if applicable.'),
  discountPercentage: z.number().min(0).max(100).optional().describe('The percentage discount, if applicable.'),
});
export type ProductDeal = z.infer<typeof ProductDealSchema>;

const AutomatedProductCuratorOutputSchema = z.array(ProductDealSchema).describe('An array of extracted product deal information.');
export type AutomatedProductCuratorOutput = z.infer<typeof AutomatedProductCuratorOutputSchema>;

// Wrapper function to call the Genkit flow
export async function automateProductCurator(input: AutomatedProductCuratorInput): Promise<AutomatedProductCuratorOutput> {
  return automatedProductCuratorFlow(input);
}

// Internal schema for the prompt's input, including the fetched HTML content
const ProductExtractionPromptInputSchema = z.object({
  htmlContent: z.string().describe('The raw HTML content of the product page.'),
  affiliateProgramName: z.string().describe('The name of the affiliate program (e.g., Amazon Associates US).'),
  categoryHint: z.string().optional().describe('A hint about the product category on the page to aid extraction.'),
  url: z.string().url().describe('The original URL that was scraped.'),
});

// Genkit Prompt definition
const productExtractionPrompt = ai.definePrompt({
  name: 'productExtractionPrompt',
  input: { schema: ProductExtractionPromptInputSchema },
  output: { schema: AutomatedProductCuratorOutputSchema },
  prompt: `You are an expert product curator for an affiliate deals website. Your task is to extract detailed product information from the provided HTML content.
Focus on identifying product names, descriptions, current prices, original prices (if discounted), discount percentages, high-quality image URLs, and the direct affiliate link to the product page.
If a product has a rating, include it. Ensure that the affiliate link is the direct link to the product on the merchant's site.

**Affiliate Program**: {{{affiliateProgramName}}}
{{#if categoryHint}}
**Category Hint**: {{{categoryHint}}}
{{/if}}

**Instructions for Output**:
Extract the information into a JSON array of product objects, following this schema. If multiple products are found, include all of them. If no product information can be confidently extracted, return an empty JSON array ([]).
Ensure all numerical fields like 'price', 'oldPrice', 'rating', and 'discountPercentage' are outputted as numbers, not strings.

**HTML Content**:
${'```html'}
{{{htmlContent}}}
${'```'}
`,
});

// Genkit Flow definition
const automatedProductCuratorFlow = ai.defineFlow(
  {
    name: 'automatedProductCuratorFlow',
    inputSchema: AutomatedProductCuratorInputSchema,
    outputSchema: AutomatedProductCuratorOutputSchema,
  },
  async (input) => {
    let htmlContent: string;
    try {
      const response = await fetch(input.url);
      if (!response.ok) {
        console.error(`Failed to fetch URL: ${input.url}, status: ${response.status}, text: ${await response.text()}`);
        throw new Error(`Failed to fetch URL: ${input.url}, status: ${response.status}`);
      }
      htmlContent = await response.text();
    } catch (error) {
      console.error('Error fetching URL:', error);
      // Return an empty array on fetch error, allowing upstream logic to handle missing data.
      return [];
    }

    // Call the prompt with the fetched HTML content and other input parameters
    const { output } = await productExtractionPrompt({
      htmlContent,
      affiliateProgramName: input.affiliateProgramName,
      categoryHint: input.categoryHint,
      url: input.url,
    });

    // The output is already typed by the prompt's output schema
    return output!;
  }
);
