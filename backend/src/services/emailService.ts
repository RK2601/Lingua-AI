import sgMail from "@sendgrid/mail";
import { env } from "../lib/env";

const requireSendgrid = () => {
  if (!env.sendgridApiKey || !env.sendgridFromEmail) {
    throw new Error("SendGrid configuration is missing");
  }
};

export const sendEmail = async ({
  to,
  subject,
  text,
  html,
}: {
  to: string;
  subject: string;
  text: string;
  html: string;
}) => {
  requireSendgrid();
  sgMail.setApiKey(env.sendgridApiKey);
  await sgMail.send({
    to,
    from: env.sendgridFromEmail,
    subject,
    text,
    html,
  });
};

export const sendVerificationEmail = async (
  email: string,
  token: string
) => {
  const verificationUrl = `${env.frontendUrl}/verify-email?token=${token}`;
  return sendEmail({
    to: email,
    subject: "Verify your LinguaAI Hub account",
    text: `Click this link to verify your email: ${verificationUrl}`,
    html: `
      <h1>Verify Your Email</h1>
      <p>Click the button below to verify your email address:</p>
      <a href="${verificationUrl}" style="background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
        Verify Email
      </a>
      <p>Or copy this link: ${verificationUrl}</p>
    `,
  });
};

export const sendPasswordResetEmail = async (
  email: string,
  token: string
) => {
  const resetUrl = `${env.frontendUrl}/reset-password?token=${token}`;
  return sendEmail({
    to: email,
    subject: "Reset your password",
    text: `Click this link to reset your password: ${resetUrl}`,
    html: `
      <h1>Reset Your Password</h1>
      <p>Click the button below to reset your password:</p>
      <a href="${resetUrl}" style="background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
        Reset Password
      </a>
      <p>This link expires in 1 hour.</p>
    `,
  });
};
