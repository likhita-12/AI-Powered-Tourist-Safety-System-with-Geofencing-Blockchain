# Email Configuration Guide

## Setting Up Email for Contact Form

The contact form sends emails using Nodemailer. Here's how to configure it:

### Gmail Setup (Recommended for Development)

1. **Enable 2-Factor Authentication**
   - Go to your Google Account settings
   - Enable 2-Step Verification

2. **Generate App Password**
   - Visit: https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Copy the generated 16-character password

3. **Configure Backend .env**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-character-app-password
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-character-app-password
   SUPPORT_EMAIL=support@touristsafe.com
   ```

### Other Email Providers

#### Outlook/Hotmail
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

#### Yahoo Mail
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=your-email@yahoo.com
SMTP_PASS=your-app-password
```

#### Custom SMTP Server
```env
SMTP_HOST=your-smtp-server.com
SMTP_PORT=587
SMTP_USER=your-username
SMTP_PASS=your-password
```

### Testing Email Configuration

After setting up, restart your backend server. The email service will automatically verify the configuration on startup.

If emails fail to send:
1. Check your .env file has correct credentials
2. For Gmail, ensure you're using an App Password, not your regular password
3. Check firewall/network settings
4. Verify SMTP port is not blocked

### Email Features

- **Automatic confirmation email** sent to the user
- **Notification email** sent to support team
- **HTML formatted emails** with professional styling
- **Error handling** with fallback messages

