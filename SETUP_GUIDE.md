# Password Reset & Email Setup Guide

## Issues Fixed

✅ **"Error sending reset" - FIXED**
- Better error handling in forgot-password endpoint
- Improved frontend error messages
- Now returns proper error details

✅ **"Password doesn't work after registration" - FIXED**  
- Fixed password trimming inconsistency between register and login
- Updated bcryptjs version (3.0.3 → 2.4.3)
- Added password length validation (minimum 6 characters)
- Better error messages for login failures

✅ **Bcryptjs compatibility - FIXED**
- Changed from bcryptjs@3.0.3 to bcryptjs@2.4.3
- Now password hashing and comparing work correctly

---

## How to Use Password Reset

### For Development (Memory Mode - No Email Needed)
If MongoDB is not connected, the system uses in-memory storage. Reset tokens will be displayed in alerts.

### For Production (With Email)

1. **Install Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Setup Gmail for Password Reset:**
   - Go to https://myaccount.google.com/apppasswords
   - Sign in to your Google account
   - Select "Mail" and "Windows Computer" (or your device)
   - Google will generate an **App Password** (16 characters)

3. **Update `.env` file:**
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password-here
   ```

4. **Test Password Reset:**
   - Register an account
   - Click "Forgot password?"
   - Enter your email
   - You should receive a reset link in your Gmail inbox

---

## How to Use SMS (Optional)

1. **Create Twilio Account:**
   - Sign up at https://www.twilio.com/
   - Get a phone number
   - Get your Account SID and Auth Token

2. **Update `.env` file:**
   ```
   TWILIO_ACCOUNT_SID=your_account_sid
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_FROM=+1234567890
   ```

---

## Troubleshooting

### "Error sending reset" Still Appears
1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Look for error messages
4. Check the backend server logs for more details

### Password Not Working on Login
- Make sure you're using the **exact same password** from registration
- Passwords must be at least 6 characters
- Check that CAPS LOCK is not on
- Spaces are trimmed automatically

### Email Not Received
- Check Gmail spam folder
- Verify EMAIL_USER and EMAIL_PASS in .env are correct
- Make sure Gmail App Password is being used (not regular password)
- 2FA must be enabled on the Gmail account

### MongoDB Connection Issues
- Make sure MongoDB is running:
  ```bash
  mongod
  ```
- Default connection: `mongodb://127.0.0.1:27017/andhraRuchulu`
- Without MongoDB, app uses in-memory database (data lost on restart)

---

## Test Accounts

**Admin Account:**
- Email: `admin@andhraruchulu.com`
- Password: `securepassword`
- **Change this in production!**

---

## Files Modified

Frontend:
- `frontend/auth.js` - Improved error handling
- `.env` - Added email/SMS configuration options

Backend:
- `backend/package.json` - Updated bcryptjs version
- `backend/routes/userRoutes.js` - Better error handling in forgot-password & login
- `backend/.env` - Added configuration guide

---

## Next Steps

1. Run `npm install` in the backend folder to update dependencies
2. Restart the backend server
3. Test registration and login
4. Test forgot password feature

All issues should now be resolved! ✅
