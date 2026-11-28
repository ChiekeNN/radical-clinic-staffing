export async function POST() {
  return Response.json(
    { ok: false, message: "This service is temporarily unavailable. Please contact us by email." },
    { status: 503 },
  );
}
