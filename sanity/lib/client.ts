import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

const client = projectId ? createClient({ projectId, dataset, apiVersion, useCdn: true }) : null;

/* Without a project id the site still builds; queries return the fallback. */
export async function sanityFetch<T>(query: string, params: QueryParams = {}, fallback: T): Promise<T> {
  if (!client) return fallback;
  const result = await client.fetch<T>(query, params, { next: { revalidate: 60 } });
  return result ?? fallback;
}
