// src/content/<collection>/config.ts
// This file lives in the federated repo but is *used* by the engine.
// The engine's render.collections.ts will auto-discover and register it.

import { defineCollection, z } from "astro:content";

/**
 * Optional override for the collection name.
 * If omitted, the engine will use the folder name ("arl", "trinity", etc.).
 *
 * Example: export const COLLECTION_NAME = "arl";
 */
export const COLLECTION_NAME = "<collection-name>"; // e.g. "arl"

/**
 * Collection configuration
 *
 * Fields here are what the engine + theme adapter expect:
 * - title: required, used for listings + <title>
 * - summary/description: used for index cards and meta
 * - date/created/updated: any of these can be used for display
 * - author/categories/tags: all optional but supported by the layouts
 * - image: optional hero/preview image path
 * - sortIndex: optional manual ordering within a collection
 * - role: "doc" vs "index" (future use; currently defaults to "doc")
 */
export const collection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),

    summary: z.string().optional(),
    description: z.string().optional(),

    // Dates — any/all optional, but when present they should be ISO:
    //   2025-12-03
    //   2025-12-03T14:30:00Z
    date: z.date().optional(),
    created: z.date().optional(),
    updated: z.date().optional(),

    author: z.string().optional(),

    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),

    // Path or URL to an image; theme just treats it as a string
    image: z.string().optional(),

    // Optional manual sort order for index pages
    sortIndex: z.number().optional(),

    // Semantic role inside the collection (not used heavily yet)
    role: z.enum(["doc", "index"]).default("doc"),
  }),
});
