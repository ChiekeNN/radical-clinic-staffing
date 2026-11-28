function unavailable() {
  return Response.json({ ok: false, message: "Admin console is unavailable." }, { status: 503 });
}
export const PATCH = unavailable;
export const DELETE = unavailable;
