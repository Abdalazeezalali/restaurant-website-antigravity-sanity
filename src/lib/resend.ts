import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({ to, subject, html }: { to: string, subject: string, html: string }) {
    try {
        const data = await resend.emails.send({
            from: 'Neon Bites <onboarding@resend.dev>', // Update this with a verified domain later
            to,
            subject,
            html,
        });
        return data;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
}

export default resend;
