import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';
import { siteConfig } from '../../config/site';

type Data = {
  message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trims a submitted value to a string of at most `max` characters. */
const clean = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

/** Collapses line breaks so a value is safe to use in an email header. */
const singleLine = (value: string): string => value.replace(/[\r\n]+/g, ' ');

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const body = (req.body ?? {}) as Record<string, unknown>;
  const name = singleLine(clean(body.name, 200));
  const email = singleLine(clean(body.email, 320));
  const phone = singleLine(clean(body.phone, 50));
  const message = clean(body.message, 5000);

  if (!name || !message || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ message: 'Invalid data' });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM, RECIPIENT_EMAIL } =
    process.env;
  // The message must be sent from an address this server is allowed to send
  // as. Using the visitor's address here gets the mail rejected or rewritten.
  const sender = SMTP_FROM || SMTP_USER;

  if (!SMTP_HOST || !sender || !RECIPIENT_EMAIL) {
    console.error('Contact form is not configured: set SMTP_HOST, SMTP_USER/SMTP_FROM and RECIPIENT_EMAIL.');
    return res.status(500).json({ message: 'Error sending email' });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
  });

  try {
    await transporter.sendMail({
      from: { name: `${siteConfig.name} website`, address: sender },
      to: RECIPIENT_EMAIL,
      replyTo: { name, address: email },
      subject: `New enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        '',
        message,
      ].join('\n'),
    });

    return res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error sending email' });
  }
}
