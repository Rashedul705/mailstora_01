const nodemailer = require('nodemailer');
require('dotenv').config();
const { buildEmail } = require('./emailTemplate');

function mailSettings() {
    const port = Number(process.env.EMAIL_PORT || 587);
    const secure = String(process.env.EMAIL_SECURE || '').toLowerCase() === 'true' || port === 465;
    return {
        host: process.env.EMAIL_HOST,
        port,
        secure,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    };
}

function missingMailSettings() {
    return ['EMAIL_HOST', 'EMAIL_PORT', 'EMAIL_USER', 'EMAIL_PASS'].filter((key) => !String(process.env[key] || '').trim());
}

function createTransporter() {
    return nodemailer.createTransport(mailSettings());
}

/**
 * Send an email.
 *
 * @param {string}   to          - Recipient address
 * @param {string}   subject     - Subject line
 * @param {string}   text        - Plain-text fallback
 * @param {string}   html        - HTML content snippet or full html
 * @param {Array|Object} [opts]  - Attachments array (legacy), or options object:
 *   opts.title       - Heading shown in email body card
 *   opts.preheader   - Short inbox preview text
 *   opts.buttonText  - CTA button label (omit to hide)
 *   opts.buttonUrl   - CTA button URL   (omit to hide)
 *   opts.raw         - If true, send html as-is without the template wrapper
 *   opts.attachments - Array of nodemailer attachment objects
 */
const sendEmail = async (to, subject, text, html, opts = {}) => {
    const missing = missingMailSettings();
    if (missing.length) {
        const error = new Error(`Email is not configured. Set ${missing.join(', ')} on the server.`);
        error.code = 'EMAIL_NOT_CONFIGURED';
        throw error;
    }
    if (!to || !String(to).includes('@')) {
        throw new Error('A valid recipient email is required.');
    }

    let attachments = [];
    let templateOpts = {};

    // Backward-compat: fifth arg used to be an attachments array
    if (Array.isArray(opts)) {
        attachments = opts;
    } else {
        attachments = opts.attachments || [];
        templateOpts = opts;
    }

    // Wrap html in branded template unless caller opts out
    const finalHtml = templateOpts.raw
        ? html
        : buildEmail({
            title:      templateOpts.title      || '',
            content:    html                    || '',
            preheader:  templateOpts.preheader  || text || '',
            buttonText: templateOpts.buttonText || '',
            buttonUrl:  templateOpts.buttonUrl  || ''
        });

    try {
        const mailOptions = {
            from: `"MailStora" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text,
            html: finalHtml,
            attachments
        };

        const info = await createTransporter().sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
        return info;
    } catch (error) {
        console.error('Email Service Error:', error.message);
        const wrapped = new Error(error.code === 'EMAIL_NOT_CONFIGURED' ? error.message : `Failed to send email: ${error.message}`);
        wrapped.code = error.code;
        throw wrapped;
    }
};

module.exports = { sendEmail, buildEmail, missingMailSettings, mailSettings };
