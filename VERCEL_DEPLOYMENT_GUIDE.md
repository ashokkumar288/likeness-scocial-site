# Vercel Deployment Guide for Likeness Social

## ✅ Pre-Deployment Checklist

Your project is now ready for Vercel deployment! Here's what was fixed:

- ✅ Removed `output: 'export'` from `next.config.js` to enable API routes
- ✅ `.gitignore` properly excludes `.env.local` files
- ✅ All dependencies are listed in `package.json`
- ✅ API route for contact form is ready

## 📋 Deployment Steps

### Step 1: Push to Git Repository (if not already done)

Make sure your code is in a Git repository (GitHub, GitLab, or Bitbucket):

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push
```

### Step 2: Deploy to Vercel

#### Option A: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click **"Add New Project"**
3. Import your Git repository
4. Vercel will auto-detect Next.js settings:
   - **Framework Preset**: Next.js
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from your project directory)
vercel

# For production deployment
vercel --prod
```

### Step 3: Configure Environment Variables

**CRITICAL**: Your contact form won't work until you add these environment variables!

1. In your Vercel project dashboard, go to **Settings** → **Environment Variables**

2. Add the following variables:

| Variable Name | Example Value | Description |
|--------------|---------------|-------------|
| `SMTP_HOST` | `smtp.gmail.com` | Your SMTP server |
| `SMTP_PORT` | `587` | SMTP port (usually 587) |
| `SMTP_SECURE` | `false` | Use `false` for port 587 |
| `SMTP_USER` | `your-email@gmail.com` | Your email address |
| `SMTP_PASSWORD` | `your-app-password` | Your app password (NOT regular password!) |
| `SMTP_FROM_EMAIL` | `your-email@gmail.com` | Email to send from |
| `CONTACT_EMAIL` | `your-email@gmail.com` | Where to receive contact form submissions |
| `SEND_AUTO_REPLY` | `true` | Enable auto-reply to users (optional) |

3. Set environment for: **Production**, **Preview**, and **Development**

4. Click **Save**

5. **Redeploy** your project for changes to take effect

### Step 4: Get SMTP Credentials

#### For Gmail:

1. Enable 2-Factor Authentication on your Google Account
2. Go to: https://myaccount.google.com/apppasswords
3. Generate an "App Password" for "Mail"
4. Use this 16-character password as `SMTP_PASSWORD`

#### For Other Providers:

See `SMTP_SETUP_GUIDE.md` for detailed instructions for:
- Outlook/Office 365
- Yahoo
- SendGrid
- Mailgun
- Custom SMTP servers

### Step 5: Test Your Deployment

1. Visit your deployed URL (e.g., `https://your-project.vercel.app`)
2. Test the contact form:
   - Fill out all fields
   - Submit the form
   - Check if you receive the email
   - Verify auto-reply (if enabled)

## 🔍 Troubleshooting

### Contact Form Not Working

**Check Vercel Function Logs:**
1. Go to your Vercel project dashboard
2. Click on **Deployments**
3. Click on your latest deployment
4. Go to **Functions** tab
5. Click on the `/api/contact` function
6. View the logs for errors

**Common Issues:**

| Problem | Solution |
|---------|----------|
| "Failed to send email" | Check SMTP credentials in environment variables |
| "Missing required fields" | Ensure form is sending name, email, and message |
| SMTP authentication error | Verify app password (not regular password) |
| Connection timeout | Check SMTP_HOST and SMTP_PORT are correct |
| Auto-reply not working | Set `SEND_AUTO_REPLY=true` in environment variables |

### Build Errors

If deployment fails, check:
- All dependencies are in `package.json`
- No TypeScript errors (run `npm run lint` locally)
- No build errors (run `npm run build` locally)

## 🚀 Custom Domain (Optional)

1. In Vercel dashboard, go to **Settings** → **Domains**
2. Add your custom domain (e.g., `likenesssocial.com`)
3. Follow Vercel's DNS configuration instructions
4. Wait for DNS propagation (usually 5-30 minutes)

## 📊 Monitoring & Analytics

Vercel provides built-in analytics:
- **Analytics**: View page views, unique visitors, and performance
- **Speed Insights**: Monitor Core Web Vitals
- **Functions**: Monitor API route performance and errors

## 🔐 Security Best Practices

✅ Never commit `.env.local` files (already in `.gitignore`)
✅ Use App Passwords, not regular account passwords
✅ Regularly rotate SMTP credentials
✅ Monitor function logs for suspicious activity
✅ Consider rate limiting for production (Vercel provides DDoS protection)

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Environment Variables on Vercel](https://vercel.com/docs/environment-variables)
- [Vercel Function Logs](https://vercel.com/docs/functions/logs)

## 💡 Tips

- **Preview Deployments**: Every Git push creates a preview URL for testing
- **Automatic Deployments**: Pushes to main branch auto-deploy to production
- **Rollbacks**: Easily rollback to previous deployments in the dashboard
- **Collaboration**: Invite team members to your Vercel project

---

## Need Help?

If you encounter issues:
1. Check Vercel function logs first
2. Review `SMTP_SETUP_GUIDE.md` for email configuration
3. Test locally with `npm run dev` and `.env.local` file
4. Contact Vercel support (they're very responsive!)

Good luck with your deployment! 🎉

