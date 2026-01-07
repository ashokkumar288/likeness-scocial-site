# Contact Form SMTP Setup Guide

This guide will help you set up the contact form with SMTP email functionality.

## 🚀 Quick Start

### 1. Install Dependencies

First, install the required nodemailer package:

```bash
npm install nodemailer @types/nodemailer
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root of your project (copy from `env.example.txt`):

```env
# SMTP Server Settings
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false

# SMTP Authentication
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Email Settings
SMTP_FROM_EMAIL=your-email@gmail.com
CONTACT_EMAIL=your-email@gmail.com

# Optional: Enable auto-reply to users
SEND_AUTO_REPLY=true
```

### 3. SMTP Provider Setup

#### For Gmail (Recommended for Testing):

1. Enable 2-Factor Authentication on your Google account
2. Go to [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Generate a new "App Password"
4. Use your Gmail address as `SMTP_USER`
5. Use the generated 16-character password as `SMTP_PASSWORD`

#### For Other Providers:

**Outlook/Office365:**
```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_SECURE=false
```

**Yahoo:**
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_SECURE=false
```

**SendGrid:**
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
```

**Mailgun:**
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
```

### 4. Test the Contact Form

1. Start your development server:
```bash
npm run dev
```

2. Navigate to your site (usually `http://localhost:3000`)
3. Click "Contact Us" or "Book Your Demo Today" button
4. Fill out the form and submit
5. Check your configured email inbox for the contact form submission

## 📧 Features

- **Modern Popup Modal**: Beautiful glassmorphism design with animations
- **Form Validation**: Required fields and email validation
- **SMTP Integration**: Send emails via any SMTP provider
- **Auto-Reply**: Optional automated response to form submitters
- **Success/Error States**: User-friendly feedback messages
- **Mobile Responsive**: Works perfectly on all devices

## 🎨 Customization

### Change Modal Appearance

Edit `components/ContactModal.tsx`:
- Modify colors, spacing, or styles
- Add/remove form fields
- Customize success/error messages

### Modify Email Template

Edit `app/api/contact/route.ts`:
- Update the HTML email template in `mailOptions.html`
- Customize the auto-reply message
- Change email subject lines

## 🔒 Security Notes

- Never commit `.env.local` to version control (it's already in `.gitignore`)
- Use app-specific passwords instead of your main email password
- Consider using a dedicated SMTP service for production (SendGrid, Mailgun, etc.)
- For production, consider rate limiting to prevent spam

## 🐛 Troubleshooting

### "Failed to send email" error:

1. **Check credentials**: Verify SMTP_USER and SMTP_PASSWORD are correct
2. **Gmail blocks login**: Make sure you're using an App Password, not your regular password
3. **Port issues**: Try port 465 with `SMTP_SECURE=true` if 587 doesn't work
4. **Firewall**: Some networks block SMTP ports
5. **Environment variables**: Restart your dev server after changing `.env.local`

### Form submits but no email received:

1. Check spam/junk folder
2. Verify `CONTACT_EMAIL` is correct in `.env.local`
3. Check server console for error messages
4. Test SMTP credentials with an email client

### Common Gmail Errors:

- **"Invalid login"**: Use App Password, not regular password
- **"Less secure app"**: Enable 2FA and use App Passwords
- **"Daily limit exceeded"**: Gmail has daily sending limits for free accounts

## 📝 Production Recommendations

For production use, consider:

1. **Professional SMTP Service**: Use SendGrid, Mailgun, or AWS SES
2. **Rate Limiting**: Implement rate limiting on the API route
3. **CAPTCHA**: Add reCAPTCHA to prevent spam
4. **Database Logging**: Store form submissions in a database
5. **Email Queue**: Use a queue system for better reliability

## 💡 Need Help?

If you encounter issues:
1. Check the browser console for errors
2. Check the terminal/server console for backend errors
3. Verify all environment variables are set correctly
4. Ensure nodemailer is installed properly

---

**Built with Next.js 14, React, TypeScript, and Nodemailer**

