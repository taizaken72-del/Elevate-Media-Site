import { Router } from "express";
import { db, contactSubmissionsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";
import { sendContactNotification } from "../mailer";

const router = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      error: "Validation failed",
      details: parsed.error.message,
    });
    return;
  }

  const { name, businessName, email, phone, message } = parsed.data;

  const [submission] = await db
    .insert(contactSubmissionsTable)
    .values({ name, businessName, email, phone, message })
    .returning();

  req.log.info({ submissionId: submission.id }, "Contact form submitted");

  sendContactNotification({ name, businessName, email, phone, message }).catch((err) => {
    req.log.error({ err }, "Failed to send contact notification email");
  });

  res.status(201).json({
    id: submission.id,
    name: submission.name,
    businessName: submission.businessName,
    email: submission.email,
    phone: submission.phone,
    message: submission.message,
    createdAt: submission.createdAt.toISOString(),
  });
});

export default router;
