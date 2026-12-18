import { revalidatePath } from "next/cache";

/**
 * Wraps an Admin mutation route handler so that a successful (2xx) response
 * marks every storefront page stale. Public catalogue pages are ISR-cached
 * (see `revalidate` on the public routes); without this, Admin edits would
 * only appear after the revalidation window.
 *
 * Revalidation runs after the handler has finished its database writes.
 */
export function withStorefrontRevalidation<Args extends unknown[]>(
  handler: (...args: Args) => Promise<Response>,
): (...args: Args) => Promise<Response> {
  return async (...args: Args) => {
    const response = await handler(...args);
    if (response.ok) {
      revalidatePath("/", "layout");
    }
    return response;
  };
}
