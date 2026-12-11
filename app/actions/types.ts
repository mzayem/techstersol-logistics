export type ActionResult =
  | { ok: true }
  | { ok: false; errors?: Record<string, string>; message?: string };
