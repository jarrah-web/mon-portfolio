import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const name = typeof body.name === 'string' ? body.name.trim() : '';
        const email = typeof body.email === 'string' ? body.email.trim() : '';
        const message = typeof body.message === 'string' ? body.message.trim() : '';

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Tous les champs sont requis.' },
                { status: 400 }
            );
        }

        const smtpUser = process.env.SMTP_USER?.trim();
        const smtpPass = process.env.SMTP_PASSWORD?.replace(/\s+/g, '');

        if (!smtpUser || !smtpPass) {
            console.error('Variables SMTP_USER ou SMTP_PASSWORD manquantes.');
            return NextResponse.json(
                { error: "Le service d'envoi d'email n'est pas encore configuré sur le serveur (SMTP_USER / SMTP_PASSWORD)." },
                { status: 500 }
            );
        }

        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
                user: smtpUser,
                pass: smtpPass,
            },
        });

        const receivedAt = new Intl.DateTimeFormat('fr-FR', {
            dateStyle: 'long',
            timeStyle: 'short',
            timeZone: 'Africa/Dakar',
        }).format(new Date());

        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

        const html = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background-color:#1d4ed8;padding:24px 28px;color:#ffffff;">
              <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.85;font-weight:600;">
                Portfolio · Mame Diarra Dieng
              </div>
              <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;font-weight:700;">
                Nouveau message de ${safeName}
              </h1>
            </td>
          </tr>

          <tr>
            <td style="padding:28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:24px;">
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #e2e8f0;">
                    <span style="display:inline-block;width:90px;font-size:13px;color:#64748b;font-weight:600;">Expéditeur</span>
                    <span style="font-size:14px;color:#0f172a;font-weight:600;">${safeName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #e2e8f0;">
                    <span style="display:inline-block;width:90px;font-size:13px;color:#64748b;font-weight:600;">Email</span>
                    <a href="mailto:${safeEmail}" style="font-size:14px;color:#1d4ed8;text-decoration:none;font-weight:500;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;">
                    <span style="display:inline-block;width:90px;font-size:13px;color:#64748b;font-weight:600;">Reçu le</span>
                    <span style="font-size:14px;color:#334155;">${receivedAt} (Dakar)</span>
                  </td>
                </tr>
              </table>

              <div style="font-size:13px;color:#64748b;font-weight:600;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:10px;">
                Message
              </div>
              <div style="background-color:#ffffff;border:1px solid #e2e8f0;border-left:4px solid #1d4ed8;border-radius:6px;padding:16px 18px;font-size:15px;line-height:1.6;color:#1e293b;">
                ${safeMessage}
              </div>

              <div style="margin-top:26px;text-align:left;">
                <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: Message depuis votre portfolio - ${name}`)}" style="display:inline-block;background-color:#1d4ed8;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 22px;border-radius:8px;">
                  Répondre à ${safeName}
                </a>
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:16px 28px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
              Email envoyé automatiquement depuis le formulaire de contact de votre portfolio.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

        await transporter.sendMail({
            from: `"Portfolio Mame Diarra Dieng" <${smtpUser}>`,
            to: smtpUser,
            subject: `[Portfolio] Nouveau message de ${name}`,
            text: `Nouveau message reçu depuis le portfolio\n\nNom : ${name}\nEmail : ${email}\nDate : ${receivedAt} (Dakar)\n\nMessage :\n${message}`,
            html,
            replyTo: email,
        });

        return NextResponse.json(
            { message: 'Message envoyé avec succès.' },
            { status: 200 }
        );
    } catch (error) {
        const err = error as { code?: string; responseCode?: number; message?: string };
        console.error("Erreur lors de l'envoi de l'email:", err);
        const detail = err?.code || err?.responseCode ? ` (${err.code ?? ''} ${err.responseCode ?? ''})`.trim() : '';
        return NextResponse.json(
            { error: `Impossible d'envoyer le message pour le moment. Vérifiez la configuration SMTP Gmail.${detail ? ` [${detail}]` : ''}` },
            { status: 500 }
        );
    }
}
