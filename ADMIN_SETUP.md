# Admin Panel Setup Guide

## 🔒 Security Setup

### Step 1: Configure Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security** → **2-Step Verification**
3. Scroll down to **App passwords**
4. Generate a new app password for "Mail"
5. Copy the 16-character password

### Step 2: Update Environment Variables

Open `frontend/.env.local` and update these values:

```env
# Admin Configuration
ADMIN_EMAIL=your-actual-email@gmail.com
ADMIN_SECRET_KEY=generate-a-random-secret-key-here
GMAIL_APP_PASSWORD=your-16-char-gmail-app-password
```

**Important:**
- Replace `ADMIN_EMAIL` with your actual Gmail address
- Replace `ADMIN_SECRET_KEY` with a strong random string (use https://randomkeygen.com/)
- Replace `GMAIL_APP_PASSWORD` with the app password from Step 1

### Step 3: Secure Your Environment File

Never commit `.env.local` to Git:

```bash
# Already in .gitignore, but verify:
cat frontend/.gitignore | grep .env.local
```

---

## 🎯 How to Use Admin Panel

### Access Flow:

1. **Open App** → Click Mail icon (top right)
2. **Click "Admin Settings"** button
3. **Enter your admin email** (must match `ADMIN_EMAIL` in env)
4. **Check your email** for 5-digit OTP code
5. **Enter OTP** to gain access
6. **Edit menu** (editor interface will be available)

### Security Features:

- ✅ OTP expires in 5 minutes
- ✅ Session token expires in 2 hours
- ✅ Only configured admin email can access
- ✅ All secrets stored server-side in .env.local
- ✅ No sensitive data exposed to frontend/browser

---

## 🚨 Important Security Notes

1. **Never share your `.env.local` file**
2. **Never commit secrets to Git**
3. **Change `ADMIN_SECRET_KEY` periodically**
4. **Use a strong, unique Gmail app password**
5. **Keep admin email private**

---

## 🛠 Production Deployment

For production (Vercel/Netlify):

1. Add all environment variables in your hosting dashboard
2. Never expose `ADMIN_EMAIL`, `ADMIN_SECRET_KEY`, or `GMAIL_APP_PASSWORD`
3. Use Redis for OTP storage (currently using in-memory store)

---

## 📝 Next Steps

- Implement menu editor UI
- Add menu update API endpoint
- Integrate with Google Sheets for menu storage
- Add audit logs for admin actions

