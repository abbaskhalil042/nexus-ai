import nodemailer from "nodemailer";
import { env } from "./env";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export async function sendVerificationEmail(toEmail: string, token: string) {
  const verifyUrl = `http://localhost:4001/api/v1/auth/verify-email?token=${token}`;

  await transporter.sendMail({
    from: `"Cratoly" <${env.SMTP_FROM}>`,
    to: toEmail,
    subject: "Verify your email address | Cratoly",
    text: `
Welcome to Cratoly!

We're excited to have you on board.

Please verify your email address by visiting the link below:

${verifyUrl}

This verification link expires in 5 minutes.

If you didn't create a Cratoly account, you can safely ignore this email.

The Cratoly Team
  `,
    html: `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Verify your email</title>
      </head>

      <body style="margin: 0; padding: 0; background-color: #f4f6f8; font-family: Arial, Helvetica, sans-serif;">

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
          style="background-color: #f4f6f8; padding: 40px 16px;">
          <tr>
            <td align="center">

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                style="max-width: 520px; background-color: #ffffff; border-radius: 12px; overflow: hidden;">

                <!-- Header -->
                <tr>
                  <td align="center" style="padding: 32px 24px 16px;">
                    <h1 style="margin: 0; color: #111827; font-size: 26px;">
                      Cratoly
                    </h1>
                  </td>
                </tr>

                <!-- Content -->
                <tr>
                  <td style="padding: 16px 32px 32px; color: #374151;">

                    <h2 style="margin: 0 0 16px; color: #111827; font-size: 22px;">
                      Verify your email address
                    </h2>

                    <p style="font-size: 15px; line-height: 1.7;">
                      Welcome to Cratoly! We're excited to have you on board.
                    </p>

                    <p style="font-size: 15px; line-height: 1.7;">
                      Please confirm your email address by clicking the button below.
                    </p>

                    <!-- CTA Button -->
                    <table role="presentation" cellspacing="0" cellpadding="0"
                      style="margin: 28px auto;">
                      <tr>
                        <td align="center" bgcolor="#2563eb" style="border-radius: 8px;">
                          <a href="${verifyUrl}"
                            style="display: inline-block; padding: 14px 32px;
                            color: #ffffff; font-size: 15px; font-weight: bold;
                            text-decoration: none; border-radius: 8px;">
                            Verify Email Address
                          </a>
                        </td>
                      </tr>
                    </table>

                    <p style="font-size: 13px; color: #6b7280; line-height: 1.6;">
                      This verification link will expire in <strong>5 minutes</strong>.
                    </p>

                    <p style="font-size: 13px; color: #6b7280; line-height: 1.6;">
                      If the button doesn't work, copy and paste this URL into your browser:
                    </p>

                    <p style="font-size: 12px; line-height: 1.6; word-break: break-all;">
                      <a href="${verifyUrl}" style="color: #2563eb;">
                        ${verifyUrl}
                      </a>
                    </p>

                    <p style="font-size: 13px; color: #6b7280; line-height: 1.6;">
                      If you didn't create a Cratoly account, you can safely ignore this email.
                    </p>

                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td align="center"
                    style="padding: 20px; background-color: #f9fafb;
                    color: #9ca3af; font-size: 12px;">
                    © ${new Date().getFullYear()} Cratoly. All rights reserved.
                  </td>
                </tr>

              </table>

            </td>
          </tr>
        </table>

      </body>
    </html>
  `,
  });
}
