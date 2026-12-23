import { prisma } from "@/lib/db";
import { sendInquiryConfirmationEmail } from "@/lib/email";

async function deliver() {
  const jobs = await prisma.inquiry.findMany({
    where: { delivery: "pending", retryAt: { lte: new Date() } },
    orderBy: { retryAt: "asc" },
    take: 20,
    include: { lead: { include: { contact: true } } },
  });
  for (const job of jobs) {
    const claim = await prisma.inquiry.updateMany({
      where: { id: job.id, delivery: "pending", retryAt: { lte: new Date() } },
      data: { retryAt: new Date(Date.now() + 60000) },
    });
    if (!claim.count) continue;
    const data = job.payload as Record<string, string>;
    const blocked = job.lead.contact?.suppressed;
    const result = blocked
      ? null
      : await sendInquiryConfirmationEmail({ to: data.email, name: data.name, key: job.id });
    await prisma.inquiry.update({
      where: { id: job.id },
      data: {
        delivery: blocked
          ? "suppressed"
          : result?.sent
            ? "sent"
            : job.attempts >= 4
              ? "failed"
              : "pending",
        attempts: { increment: 1 },
        retryAt: new Date(Date.now() + 60000 * 2 ** job.attempts),
      },
    });
  }
}
for (;;) {
  try {
    await deliver();
  } catch {
    console.error("Delivery cycle failed");
  }
  await new Promise((r) => setTimeout(r, 30000));
}
