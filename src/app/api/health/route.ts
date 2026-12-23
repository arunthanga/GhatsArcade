import { prisma } from "@/lib/db";
export async function GET() {
  try {
    await prisma.lead.findFirst({ select: { id: true } });
    return Response.json({ ready: true });
  } catch {
    return Response.json({ ready: false }, { status: 503 });
  }
}
