import nodemailer from 'nodemailer';

export interface EmailData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

export class GmailService {
  private transporter: nodemailer.Transporter | null = null;
  
  private cleanEnvVariable(value: string | undefined): string | undefined {
    return value?.trim().replace(/^['"]+|['"]+$/g, '');
  }

  private async createTransporter() {
    try {
      // Clean up environment variables
      const refreshToken = this.cleanEnvVariable(process.env.GMAIL_REFRESH_TOKEN);
      const clientId = this.cleanEnvVariable(process.env.GMAIL_CLIENT_ID);
      const clientSecret = this.cleanEnvVariable(process.env.GMAIL_CLIENT_SECRET);
      const gmailUser = this.cleanEnvVariable(process.env.GMAIL_USER);
      
      if (!refreshToken || !clientId || !clientSecret || !gmailUser) {
        const missing = [];
        if (!refreshToken) missing.push('GMAIL_REFRESH_TOKEN');
        if (!clientId) missing.push('GMAIL_CLIENT_ID');
        if (!clientSecret) missing.push('GMAIL_CLIENT_SECRET');
        if (!gmailUser) missing.push('GMAIL_USER');
        throw new Error(`Missing required Gmail OAuth2 credentials: ${missing.join(', ')}`);
      }

      // Let Nodemailer handle token generation and refresh automatically
      this.transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          type: 'OAuth2',
          user: gmailUser,
          clientId: clientId,
          clientSecret: clientSecret,
          refreshToken: refreshToken,
          // Let Nodemailer handle access token generation
        },
      });

      return this.transporter;
    } catch (error) {
      console.error('Error creating Gmail transporter:', error);
      if (error instanceof Error) {
        console.error('Error details:', error.message);
      }
      throw new Error('Failed to create Gmail transporter');
    }
  }

  async sendContactEmail(data: EmailData): Promise<boolean> {
    try {
      if (!this.transporter) {
        await this.createTransporter();
      }

      if (!this.transporter) {
        console.error('Gmail transporter failed to initialize');
        return false;
      }

      const gmailUser = this.cleanEnvVariable(process.env.GMAIL_USER);
      const receiverEmail = this.cleanEnvVariable(process.env.CONTACT_RECEIVER_EMAIL) || gmailUser;
      
      // Sanitize subject to prevent header injection
      const cleanSubject = data.subject.replace(/[\r\n]/g, ' ').trim();
      
      const mailOptions = {
        from: {
          name: 'Daacad Portfolio',
          address: gmailUser || 'daacaddeveloper@gmail.com'
        },
        to: receiverEmail?.split(',').map(email => email.trim()) || 'daacaddeveloper@gmail.com',
        replyTo: data.email,
        subject: `Portfolio Contact: ${cleanSubject}`,
        headers: {
          'X-Priority': '3 (Normal)'
        },
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; border-bottom: 2px solid #4f46e5; padding-bottom: 10px;">
              New Contact Form Submission
            </h2>
            
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
            </div>
            
            <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
              <h3 style="color: #4f46e5; margin-top: 0;">Message:</h3>
              <p style="line-height: 1.6; color: #374151;">${escapeHtml(data.message).replace(/\n/g, '<br>')}</p>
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
      if (error instanceof Error) {
        console.error('Email error details:', {
          message: error.message,
          // Log additional Nodemailer error details if available
          code: (error as any).code,
          command: (error as any).command,
          response: (error as any).response
        });
        
        // Reset transporter on authentication errors to force recreation
        if ((error as any).code === 'EAUTH' || (error as any).code === 'EAUTHENTICATIONFAILED') {
          console.log('Authentication error detected, resetting transporter');
          this.transporter = null;
        }
      }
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
        console.error('Gmail transporter is null after creation attempt');
        return false;
      }

      await this.transporter.verify();
      console.log('Gmail connection verified successfully');
      return true;
    } catch (error) {
      console.error('Gmail connection test failed:', error);
      if (error instanceof Error) {
        console.error('Connection test error details:', error.message);
      }
      return false;
    }
  }
}

// Export singleton instance
export const gmailService = new GmailService();