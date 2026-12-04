import sgMail from '@sendgrid/mail';
import "dotenv/config";
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendEmail({ to, subject, html }) {
    const msg = {
        to,
        from: process.env.SENDGRID_FROM_EMAIL,
        subject,
        html,
    };
    await sgMail.send(msg);
};

export default sendEmail;