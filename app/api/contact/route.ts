import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialisiere Resend mit deinem API Key aus der .env Datei
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    const { data, error } = await resend.emails.send({
      from: 'Artipixel <kontakt@artipixel.de>',
      to: ['info@artipixel.de'],
      subject: `Anfrage: ${subject} (${email})`,
      reply_to: email,
      // @ts-ignore - für ältere SDK Versionen
      replyTo: email, 
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #21d4ed;">Neue Projektanfrage</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>E-Mail:</strong> ${email}</p>
          <p><strong>Betreff:</strong> ${subject}</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
          <p><strong>Nachricht:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json({ error: error.message || 'Resend API Error' }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (error: any) {
    console.error("Catch Error:", error);
    return NextResponse.json({ error: error.message || 'Etwas ist schiefgelaufen' }, { status: 500 });
  }
}
