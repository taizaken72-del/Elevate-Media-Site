import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "elevatemedia.co.team@gmail.com",
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export interface ContactEmailData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  message: string;
}

export async function sendContactNotification(data: ContactEmailData) {
  await transporter.sendMail({
    from: '"Elevate Media Co. Website" <elevatemedia.co.team@gmail.com>',
    to: "elevatemedia.co.team@gmail.com",
    subject: `New Lead: ${data.businessName} — ${data.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1e3a8a; padding: 24px 32px;">
          <h1 style="color: white; margin: 0; font-size: 22px;">New Website Inquiry</h1>
          <p style="color: #93c5fd; margin: 4px 0 0;">Elevate Media Co.</p>
        </div>
        <div style="padding: 32px; background: #f8fafc; border: 1px solid #e2e8f0;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #64748b; font-size: 13px; width: 140px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Name</td>
              <td style="padding: 10px 0; color: #0f172a; font-size: 15px;">${data.name}</td>
            </tr>
            <tr style="border-top: 1px solid #e2e8f0;">
              <td style="padding: 10px 0; color: #64748b; font-size: 13px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Business</td>
              <td style="padding: 10px 0; color: #0f172a; font-size: 15px;">${data.businessName}</td>
            </tr>
            <tr style="border-top: 1px solid #e2e8f0;">
              <td style="padding: 10px 0; color: #64748b; font-size: 13px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Email</td>
              <td style="padding: 10px 0; font-size: 15px;"><a href="mailto:${data.email}" style="color: #2563eb;">${data.email}</a></td>
            </tr>
            <tr style="border-top: 1px solid #e2e8f0;">
              <td style="padding: 10px 0; color: #64748b; font-size: 13px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Phone</td>
              <td style="padding: 10px 0; font-size: 15px;"><a href="tel:${data.phone}" style="color: #2563eb;">${data.phone}</a></td>
            </tr>
            <tr style="border-top: 1px solid #e2e8f0;">
              <td style="padding: 10px 0; color: #64748b; font-size: 13px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em; vertical-align: top;">Message</td>
              <td style="padding: 10px 0; color: #0f172a; font-size: 15px; line-height: 1.6;">${data.message.replace(/\n/g, "<br>")}</td>
            </tr>
          </table>
        </div>
        <div style="padding: 20px 32px; background: #1e3a8a; text-align: center;">
          <p style="color: #93c5fd; margin: 0; font-size: 13px;">Simple websites. More calls. Less stress.</p>
        </div>
      </div>
    `,
  });
}
