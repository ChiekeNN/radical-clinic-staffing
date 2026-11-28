function unavailable() {
  return Response.json({ ok: false, message: "Admin console is unavailable." }, { status: 503 });
}
export const GET = unavailable;
export const POST = unavailable;
