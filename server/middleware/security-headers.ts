import { applySecurityHeaders } from "../../src/lib/security-headers.ts";

export default async function securityHeadersMiddleware(
  _event: unknown,
  next: () => unknown | Promise<unknown>,
): Promise<unknown> {
  const result = await next();
  if (result instanceof Response) {
    const headers = new Headers(result.headers);
    applySecurityHeaders(headers);
    return new Response(result.body, { status: result.status, statusText: result.statusText, headers });
  }
  return result;
}
