import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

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

        await transporter.sendMail({
            from: `"Portfolio Mame Diarra Dieng" <${smtpUser}>`,
            to: smtpUser,
            subject: `Nouveau message de ${name} via le Portfolio`,
            text: `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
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
