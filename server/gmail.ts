import nodemailer from 'nodemailer';
import { google } from 'googleapis';

export interface EmailData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export class GmailService {
  private transporter: nodemailer.Transporter | null = null;
  
  private async createTransporter() {
    try {
      // OAuth2 configuration
      const OAuth2 = google.auth.OAuth2;
      const oauth2Client = new OAuth2(
        process.env.GMAIL_CLIENT_ID,
        process.env.GMAIL_CLIENT_SECRET,
        "https://developers.google.com/oauthplayground"
      );

      oauth2Client.setCredentials({
        refresh_token: process.env.GMAIL_REFRESH_TOKEN
      });

      const accessToken = await oauth2Client.getAccessToken();

      this.transporter = nodemailer.createTransporter({
        service: 'gmail',
        auth: {
          type: 'OAuth2',
          user: process.env.GMAIL_USER || 'daacaddeveloper@gmail.com',
          clientId: process.env.GMAIL_CLIENT_ID,
          clientSecret: process.env.GMAIL_CLIENT_SECRET,
          refreshToken: process.env.GMAIL_REFRESH_TOKEN,
          accessToken: accessToken.token || '',
        },
      });

      return this.transporter;
    } catch (error) {
      console.error('Error creating Gmail transporter:', error);
      throw new Error('Failed to create Gmail transporter');
    }
  }

  async sendContactEmail(data: EmailData): Promise<boolean> {
    try {
      if (!this.transporter) {
        await this.createTransporter();
      }

      const mailOptions = {
        from: process.env.GMAIL_USER || 'daacaddeveloper@gmail.com',
        to: 'daacaddeveloper@gmail.com',
        subject: `Portfolio Contact: ${data.subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; border-bottom: 2px solid #4f46e5; padding-bottom: 10px;">
              New Contact Form Submission
            </h2>
            
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${data.name}</p>
              <p><strong>Email:</strong> ${data.email}</p>
              <p><strong>Subject:</strong> ${data.subject}</p>
            </div>
            
            <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
              <h3 style="color: #4f46e5; margin-top: 0;">Message:</h3>
              <p style="line-height: 1.6; color: #374151;">${data.message.replace(/\n/g, '<br>')}</p>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-radius: 8px;">
              <p style="margin: 0; color: #92400e; font-size: 14px;">
                <strong>Reply directly to:</strong> ${data.email}
              </p>
            </div>
          </div>
        `,
        text: `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject}

Message:
${data.message}

Reply directly to: ${data.email}
        `
      };

      if (!this.transporter) {
        throw new Error('Email transporter not initialized');
      }

      const result = await this.transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', result.messageId);
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }

  // Test email functionality
  async testConnection(): Promise<boolean> {
    try {
      if (!this.transporter) {
        await this.createTransporter();
      }
      
      if (!this.transporter) {
        return false;
      }

      await this.transporter.verify();
      console.log('Gmail connection verified successfully');
      return true;
    } catch (error) {
      console.error('Gmail connection test failed:', error);
      return false;
    }
  }
}

// Export singleton instance
export const gmailService = new GmailService();