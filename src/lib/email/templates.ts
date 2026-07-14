import { siteConfig } from "@/config/site";

export function passwordResetEmail(token: string): { subject: string; html: string; url: string } {
  const url = `${siteConfig.url}/reset-password?token=${token}`;

  return {
    subject: "Reset Your Password",
    url,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #111; font-size: 24px; margin-bottom: 20px;">Reset Your Password</h1>
        <p style="margin-bottom: 16px;">We received a request to reset your password for your ${siteConfig.name} account.</p>
        <p style="margin-bottom: 24px;">Click the button below to reset your password. This link will expire in 1 hour.</p>
        <a href="${url}" style="display: inline-block; background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 500;">Reset Password</a>
        <p style="margin-top: 24px; color: #666; font-size: 14px;">If you didn't request this, you can safely ignore this email.</p>
      </body>
      </html>
    `,
  };
}

export function emailVerificationEmail(token: string): { subject: string; html: string; url: string } {
  const url = `${siteConfig.url}/verify-email?token=${token}`;

  return {
    subject: "Verify Your Email Address",
    url,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #111; font-size: 24px; margin-bottom: 20px;">Verify Your Email</h1>
        <p style="margin-bottom: 16px;">Welcome to ${siteConfig.name}! Please verify your email address to get started.</p>
        <p style="margin-bottom: 24px;">Click the button below to verify your email. This link will expire in 1 hour.</p>
        <a href="${url}" style="display: inline-block; background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 500;">Verify Email</a>
        <p style="margin-top: 24px; color: #666; font-size: 14px;">If you didn't create an account, you can safely ignore this email.</p>
      </body>
      </html>
    `,
  };
}
