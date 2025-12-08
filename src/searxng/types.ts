import { z } from "zod";

/**
 * SearXNG API response schemas
 */

export const SearXNGResultSchema = z.object({
  url: z.string(),
  title: z.string(),
  content: z.string().optional(),
  engine: z.string().optional(),
  parsed_url: z.array(z.string()).optional(),
  engines: z.array(z.string()).optional(),
  positions: z.array(z.number()).optional(),
  score: z.number().optional(),
  category: z.string().optional(),
});

export const SearXNGSearchResponseSchema = z.object({
  query: z.string(),
  number_of_results: z.number().optional(),
  results: z.array(SearXNGResultSchema),
  answers: z.array(z.unknown()).optional(),
  corrections: z.array(z.string()).optional(),
  infoboxes: z.array(z.unknown()).optional(),
  suggestions: z.array(z.string()).optional(),
  unresponsive_engines: z.array(z.unknown()).optional(),
});

export type SearXNGResult = z.infer<typeof SearXNGResultSchema>;
export type SearXNGSearchResponse = z.infer<typeof SearXNGSearchResponseSchema>;
