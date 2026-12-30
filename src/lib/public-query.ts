/**
 * For public pages: returns null when the database cannot be reached, so the
 * page can still show its fixed content. Callers must tell null ("unavailable")
 * apart from an empty list.
 */
export async function publicQuery<T>(query: () => Promise<T>): Promise<T | null> {
  try {
    return await query();
  } catch (error) {
    console.error("Public page query failed:", error instanceof Error ? error.message : error);
    return null;
  }
}
