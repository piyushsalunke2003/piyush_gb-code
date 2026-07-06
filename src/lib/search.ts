import axios from "axios";
import type { SearchResponse } from "@/types";

const ELASTICSEARCH_URL = process.env.NEXT_PUBLIC_ELASTICSEARCH_URL || "";

export async function searchProducts(
  query: string,
  options?: { size?: number; from?: number; category?: string }
): Promise<SearchResponse> {
  if (!ELASTICSEARCH_URL || !query.trim()) {
    return { results: [], total: 0, took: 0 };
  }

  try {
    const { data } = await axios.post(`${ELASTICSEARCH_URL}/_search`, {
      query: {
        multi_match: {
          query,
          fields: ["title^3", "description^2", "category", "tags"],
          type: "best_fields",
          fuzziness: "AUTO",
        },
      },
      size: options?.size ?? 10,
      from: options?.from ?? 0,
      ...(options?.category && {
        post_filter: { term: { category: options.category } },
      }),
    });

    return {
      results: data.hits.hits.map((hit: Record<string, unknown>) => ({
        id: hit._id as string,
        ...(hit._source as Record<string, unknown>),
      })),
      total:
        typeof data.hits.total === "number"
          ? data.hits.total
          : data.hits.total.value,
      took: data.took,
    };
  } catch {
    return { results: [], total: 0, took: 0 };
  }
}

export async function getSuggestions(query: string): Promise<string[]> {
  if (!ELASTICSEARCH_URL || !query.trim()) {
    return [];
  }

  try {
    const { data } = await axios.post(`${ELASTICSEARCH_URL}/_search`, {
      suggest: {
        "product-suggest": {
          text: query,
          completion: {
            field: "suggest",
            fuzzy: { fuzziness: "AUTO" },
            size: 5,
          },
        },
      },
    });

    return data.suggest["product-suggest"][0].options.map(
      (opt: Record<string, unknown>) => opt.text as string
    );
  } catch {
    return [];
  }
}
