/**
 * @jest-environment node
 */
import { createMocks } from 'node-mocks-http';
import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';
import handleContact from '../pages/api/contact';

jest.mock('nodemailer');

const mockedNodemailer = nodemailer as jest.Mocked<typeof nodemailer>;

const ORIGINAL_ENV = process.env;

const post = (body: Record<string, unknown>) =>
  createMocks<NextApiRequest, NextApiResponse>({ method: 'POST', body });

describe('/api/contact', () => {
  let sendMailMock: jest.Mock;

  beforeEach(() => {
    process.env = {
      ...ORIGINAL_ENV,
      SMTP_HOST: 'smtp.test',
      SMTP_PORT: '587',
      SMTP_USER: 'website@site.test',
      SMTP_PASS: 'secret',
      RECIPIENT_EMAIL: 'owner@site.test',
    };
    delete process.env.SMTP_FROM;

    sendMailMock = jest.fn().mockResolvedValue({ messageId: '123' });
    mockedNodemailer.createTransport.mockReturnValue({
      sendMail: sendMailMock,
    } as unknown as ReturnType<typeof nodemailer.createTransport>);
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    process.env = ORIGINAL_ENV;
    jest.restoreAllMocks();
  });

  it('sends an email on valid form submission', async () => {
    const { req, res } = post({
      name: 'John Doe',
      email: 'john.doe@example.com',
      message: 'This is a test message.',
    });

    await handleContact(req, res);

    expect(sendMailMock).toHaveBeenCalledTimes(1);
    expect(res._getStatusCode()).toBe(200);
    expect(JSON.parse(res._getData())).toEqual({ message: 'Email sent successfully' });
  });

  it('sends from the site address and puts the visitor in reply-to and the body', async () => {
    const { req, res } = post({
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '01234 567890',
      message: 'This is a test message.',
    });

    await handleContact(req, res);

    const mail = sendMailMock.mock.calls[0][0];
    expect(mail.from.address).toBe('website@site.test');
    expect(mail.to).toBe('owner@site.test');
    expect(mail.replyTo).toEqual({ name: 'John Doe', address: 'john.doe@example.com' });
    expect(mail.text).toContain('john.doe@example.com');
    expect(mail.text).toContain('01234 567890');
    expect(mail.text).toContain('This is a test message.');
  });

  it('keeps line breaks out of the subject', async () => {
    const { req, res } = post({
      name: 'John\r\nBcc: someone@else.test',
      email: 'john.doe@example.com',
      message: 'Hello',
    });

    await handleContact(req, res);

    expect(sendMailMock.mock.calls[0][0].subject).not.toMatch(/[\r\n]/);
  });

  it.each([
    ['a missing email', { name: 'John Doe', email: '', message: 'Hi' }],
    ['a malformed email', { name: 'John Doe', email: 'not-an-email', message: 'Hi' }],
    ['a missing message', { name: 'John Doe', email: 'john.doe@example.com', message: '  ' }],
  ])('returns an error for %s', async (_label, body) => {
    const { req, res } = post(body);

    await handleContact(req, res);

    expect(res._getStatusCode()).toBe(400);
    expect(JSON.parse(res._getData())).toEqual({ message: 'Invalid data' });
    expect(sendMailMock).not.toHaveBeenCalled();
  });

  it('fails cleanly when SMTP is not configured', async () => {
    delete process.env.SMTP_HOST;
    const { req, res } = post({ name: 'John Doe', email: 'john.doe@example.com', message: 'Hi' });

    await handleContact(req, res);

    expect(res._getStatusCode()).toBe(500);
    expect(sendMailMock).not.toHaveBeenCalled();
  });

  it('rejects methods other than POST', async () => {
    const { req, res } = createMocks<NextApiRequest, NextApiResponse>({ method: 'GET' });

    await handleContact(req, res);

    expect(res._getStatusCode()).toBe(405);
  });
});
