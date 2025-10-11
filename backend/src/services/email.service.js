import "dotenv/config"

import transporter from '../configs/nodemailer.config.js';
import resend from '../configs/resend.config.js';
import brevoApi from '../configs/brevo.config.js';
import { contactUsEmailTemplate, emailTemplate, passwordResetEmailTemplate, passwordResetLinkTemplate, passwordResetOTPTemplate, passwordChangedTemplate, eventRegistrationConfirmationTemplate } from '../utils/emails/emailTemplate.js';

// Get email provider from environment
const EMAIL_PROVIDER = process.env.EMAIL_PROVIDER || 'nodemailer';

console.log(`📧 Email Provider: ${EMAIL_PROVIDER}`);

// Helper function to send email using the configured provider
const sendEmail = async (to, subject, htmlContent, from = 'Voxvertex <aadarsh0811@gmail.com>') => {
  if (EMAIL_PROVIDER === 'brevo') {
    try {
      // Extract email and name from 'from' field
      const fromMatch = from.match(/^(.+?)\s*<(.+?)>$/);
      const fromName = fromMatch ? fromMatch[1].trim() : 'Voxvertex';
      const fromEmail = fromMatch ? fromMatch[2] : 'noreply@voxvertex.com';

      const sendSmtpEmail = new (await import('@sendinblue/client')).SendSmtpEmail();
      sendSmtpEmail.subject = subject;
      sendSmtpEmail.htmlContent = htmlContent;
      sendSmtpEmail.sender = { name: fromName, email: fromEmail };
      sendSmtpEmail.to = [{ email: to }];

      const data = await brevoApi.sendTransacEmail(sendSmtpEmail);
      console.log(`✅ Email sent via Brevo: ${data.body.messageId}`);
      return { messageId: data.body.messageId };
    } catch (error) {
      console.error('❌ Brevo email error:', error);
      throw error;
    }
  } else if (EMAIL_PROVIDER === 'resend') {
    try {
      const { data, error } = await resend.emails.send({
        from: from,
        to: to,
        subject: subject,
        html: htmlContent,
      });

      if (error) {
        throw new Error(`Resend error: ${error.message}`);
      }

      console.log(`✅ Email sent via Resend: ${data.id}`);
      return { messageId: data.id };
    } catch (error) {
      console.error('❌ Resend email error:', error);
      throw error;
    }
  } else {
    // Use nodemailer (default)
    try {
      const mailOptions = {
        from: from,
        to: to,
        subject: subject,
        html: htmlContent,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log(`✅ Email sent via Nodemailer: ${info.messageId}`);
      return info;
    } catch (error) {
      console.error('❌ Nodemailer email error:', error);
      throw error;
    }
  }
};

const sendEmailVerification = async (to, subject, htmlContent) => {
  try {
    // Generate the email body with dynamic values (OTP, User, App Name)
    const emailHtml = emailTemplate(htmlContent.otp) // Insert OTP
      .replace('[User]', htmlContent.username) // Insert User Name
      .replace('[Your App Name]', htmlContent.appName); // Insert App Name

    // Send email using the configured provider
    const info = await sendEmail(to, subject, emailHtml);
    return info;
  } catch (error) {
    console.error('Error sending email verification:', error);
    throw error;
  }
};

const sendForgetPassword = async(to, subject, emailContent) => {
  try {
    // Reset URL: frontend + token
    // const resetUrl = `${process.env.FRONTEND_URL}/auth/reset-password?token=${emailContent.token}`;
    const resetUrl = `${emailContent.url}`;
    // Generate HTML using template
    const emailHtml = passwordResetEmailTemplate(resetUrl)
      .replaceAll('[User]', emailContent.username)
      .replaceAll('[Your App Name]', emailContent.appName);

    // Send email using the configured provider
    const info = await sendEmail(to, subject, emailHtml);
    return info;
  } catch (error) {
    console.error('Error sending forget password email:', error);
    throw error;
  }
};


const sendContactUsMail = async (userData) => {
  try {
    const { name, email, message } = userData;

    // Generate HTML template
    const emailHtml = contactUsEmailTemplate(name, email, message);

    // Send email using the configured provider
    const info = await sendEmail(
      "aadarsh0811@gmail.com", // Admin email
      "New Contact Us Message",
      emailHtml,
      `"Voxvertex Contact" <onboarding@resend.dev>`
    );
    return info;
  } catch (error) {
    console.error("Error sending Contact Us email:", error);
    throw error;
  }
};

const sendPasswordResetOTP = async (to, subject, emailContent) => {
  try {
    console.log('📧 Sending password reset email to:', to);
    
    // Check if it's a reset link or OTP
    let emailHtml;
    if (emailContent.resetLink) {
      // Use reset link template
      emailHtml = passwordResetLinkTemplate(emailContent.resetLink)
        .replaceAll('[User]', emailContent.username)
        .replaceAll('[Your App Name]', emailContent.appName);
    } else {
      // Use OTP template
      emailHtml = passwordResetOTPTemplate(emailContent.otp)
        .replaceAll('[User]', emailContent.username)
        .replaceAll('[Your App Name]', emailContent.appName);
    }

    console.log('📤 Preparing to send password reset email...');
    
    // Send email using the configured provider
    const info = await sendEmail(to, subject, emailHtml);
    console.log('✅ Password reset email sent successfully:', info.messageId);
    return info;
  } catch (error) {
    console.error('❌ Error sending password reset email:', error);
    throw error;
  }
};

const sendPasswordChangedConfirmation = async (to, subject, emailContent) => {
  try {
    // Generate HTML using template
    const emailHtml = passwordChangedTemplate()
      .replaceAll('[User]', emailContent.username)
      .replaceAll('[Date]', emailContent.date);

    // Send email using the configured provider
    const info = await sendEmail(to, subject, emailHtml);
    return info;
  } catch (error) {
    console.error('Error sending password changed confirmation email:', error);
    throw error;
  }
};

const sendEventRegistrationConfirmation = async (to, subject, eventData, ticketData, userData) => {
  try {
    console.log('📧 Sending event registration confirmation email to:', to);
    console.log('📧 Event data received:', JSON.stringify(eventData, null, 2));
    console.log('📧 Ticket data received:', JSON.stringify(ticketData, null, 2));
    console.log('📧 User data received:', JSON.stringify(userData, null, 2));
    
    // Generate HTML using template
    const emailHtml = eventRegistrationConfirmationTemplate(eventData, ticketData, userData);
    console.log('📧 Email HTML generated, length:', emailHtml.length);

    console.log('📤 Preparing to send event registration confirmation email...');
    
    // Send email using the configured provider
    const info = await sendEmail(to, subject, emailHtml);
    console.log('✅ Event registration confirmation email sent successfully:', info.messageId);
    return info;
  } catch (error) {
    console.error('❌ Error sending event registration confirmation email:', error);
    console.error('❌ Error details:', error.message);
    console.error('❌ Error stack:', error.stack);
    throw error;
  }
};

export { sendEmailVerification, sendForgetPassword, sendContactUsMail, sendPasswordResetOTP, sendPasswordChangedConfirmation, sendEventRegistrationConfirmation };