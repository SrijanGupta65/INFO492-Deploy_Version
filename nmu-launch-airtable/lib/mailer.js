// Sends the sign-in emails (reset, invite, unlock). Uses Amazon SES when SES_FROM is set; the Amplify compute role
// needs ses:SendEmail. Without SES_FROM nothing is sent: the link is logged on the server instead (and, only when
// AUTH_DEV_LINKS=1, returned to the caller for local testing).
export async function sendMail({ to, subject, text }) {
  const from = process.env.SES_FROM;
  if (!from) { console.log(`[mail not configured] to=${to} subject=${subject}\n${text}`); return { sent: false }; }
  const { SESv2Client, SendEmailCommand } = await import('@aws-sdk/client-sesv2');
  const client = new SESv2Client({ region: process.env.SES_REGION || process.env.AWS_REGION || 'us-west-2' });
  await client.send(new SendEmailCommand({
    FromEmailAddress: from,
    Destination: { ToAddresses: [to] },
    Content: { Simple: { Subject: { Data: subject }, Body: { Text: { Data: text } } } },
  }));
  return { sent: true };
}
