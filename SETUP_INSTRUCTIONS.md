# Complete Setup Instructions
# Dr Agarwal Eye Hospital Management System

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] **Node.js (v18 or higher)** installed
  - Download from: https://nodejs.org/
  - Check version: `node --version`
  
- [ ] **npm** (comes with Node.js)
  - Check version: `npm --version`

- [ ] A **code editor** (VS Code recommended)
  - Download from: https://code.visualstudio.com/

- [ ] A modern **web browser** (Chrome, Firefox, Safari, or Edge)

---

## 🚀 Step-by-Step Setup Guide

### Option A: Using pnpm (Recommended - Faster)

#### Step 1: Open Terminal/Command Prompt
- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type `terminal`, press Enter
- **Linux**: Press `Ctrl + Alt + T`

#### Step 2: Navigate to Project Folder
```bash
cd path/to/dr-agarwal-hospital
```

Example:
```bash
# Windows
cd C:\Users\YourName\Documents\dr-agarwal-hospital

# Mac/Linux
cd ~/Documents/dr-agarwal-hospital
```

#### Step 3: Install pnpm
```bash
npm install -g pnpm
```

Wait for installation to complete (may take 1-2 minutes).

#### Step 4: Install Project Dependencies
```bash
pnpm install
```

This will download all required packages (may take 3-5 minutes).

#### Step 5: Start Development Server
```bash
pnpm dev
```

You should see:
```
  VITE v6.3.5  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

#### Step 6: Open in Browser
Open your browser and go to: **http://localhost:5173**

🎉 **Success!** The application should now be running!

---

### Option B: Using npm (Alternative)

If you prefer not to install pnpm, use npm:

#### Step 1-2: Same as Option A

#### Step 3: Install Project Dependencies
```bash
npm install
```

This may take 5-10 minutes.

#### Step 4: Start Development Server
```bash
npm run dev
```

#### Step 5: Open in Browser
Open your browser and go to: **http://localhost:5173**

---

## 🔧 Additional Commands

### Stop the Server
Press `Ctrl + C` in the terminal

### Restart the Server
```bash
pnpm dev
# or
npm run dev
```

### Build for Production
```bash
pnpm build
# or
npm run build
```

### Preview Production Build
```bash
pnpm preview
# or
npm run preview
```

---

## 🧪 Testing the Application

### 1. Test Patient Flow

1. Click "Login" in the navbar
2. Select "Patient Login"
3. Use these credentials:
   - Email: `patient@test.com`
   - Password: `password123`
4. You should see the Patient Dashboard

### 2. Test Doctor Flow

1. Logout (if logged in)
2. Click "Login" in the navbar
3. Select "Doctor Login"
4. Use these credentials:
   - Email: `doctor@test.com`
   - Password: `password123`
5. You should see the Doctor Dashboard

### 3. Test Signup

Try creating new accounts using the signup forms!

---

## 📁 Project Structure Overview

```
dr-agarwal-hospital/
├── index.html                    # HTML entry point
├── package.json                  # Project dependencies
├── vite.config.ts                # Vite configuration
├── src/
│   ├── main.jsx                  # JavaScript entry point
│   ├── app/
│   │   ├── App.jsx               # Main App component
│   │   ├── routes.js             # Route definitions
│   │   └── components/           # All React components
│   └── styles/                   # CSS files
├── README.md                     # Full documentation
├── QUICK_START.md                # Quick reference
└── SETUP_INSTRUCTIONS.md         # This file
```

---

## ❓ Common Issues & Solutions

### Issue 1: "node is not recognized"
**Problem**: Node.js not installed or not in PATH  
**Solution**: 
1. Install Node.js from https://nodejs.org/
2. Restart terminal after installation
3. Verify: `node --version`

### Issue 2: "Port 5173 already in use"
**Problem**: Another app is using port 5173  
**Solution**: Use a different port
```bash
pnpm dev --port 3000
```

### Issue 3: "Module not found" errors
**Problem**: Dependencies not installed properly  
**Solution**: Reinstall dependencies
```bash
# Delete node_modules
rm -rf node_modules pnpm-lock.yaml
# or on Windows
rmdir /s node_modules
del pnpm-lock.yaml

# Reinstall
pnpm install
```

### Issue 4: Blank page or errors in browser
**Problem**: Build or runtime errors  
**Solution**: 
1. Open browser console (F12 or Ctrl+Shift+I)
2. Check for error messages
3. Try clearing browser cache (Ctrl+Shift+Delete)
4. Restart development server

### Issue 5: Changes not reflecting
**Problem**: Browser showing cached version  
**Solution**:
1. Hard refresh: `Ctrl + F5` (Windows) or `Cmd + Shift + R` (Mac)
2. Or open in incognito mode
3. Or clear browser cache

### Issue 6: "EACCES" or permission errors (Mac/Linux)
**Problem**: Insufficient permissions  
**Solution**: Use sudo (but be careful!)
```bash
sudo npm install -g pnpm
```

---

## 💡 Tips for Development

### Hot Reload
The development server has hot reload enabled. When you save a file:
- Changes appear automatically in the browser
- No need to refresh manually

### Browser Developer Tools
Press `F12` to open:
- **Console**: See logs and errors
- **Network**: Monitor API calls
- **Elements**: Inspect HTML/CSS
- **Application > Local Storage**: View stored data

### VS Code Extensions (Recommended)
1. **ES7+ React/Redux/React-Native snippets**
2. **Prettier - Code formatter**
3. **ESLint**
4. **Tailwind CSS IntelliSense**

---

## 🌐 Accessing from Other Devices

To access the app from your phone or another computer on the same network:

1. Start the server with host flag:
```bash
pnpm dev --host
```

2. Find your IP address:
   - **Windows**: `ipconfig` (look for IPv4)
   - **Mac/Linux**: `ifconfig` or `ip addr` (look for inet)

3. On other device, open browser and go to:
```
http://YOUR_IP_ADDRESS:5173
```

Example: `http://192.168.1.100:5173`

---

## 📦 What Gets Installed?

When you run `pnpm install` or `npm install`, these are installed:

- **React 18.3.1** - UI library
- **Vite 6.3.5** - Development server & build tool
- **React Router 7.13.0** - Navigation
- **Tailwind CSS 4.1.12** - Styling
- **Lucide React** - Icons
- **Material-UI** - UI components
- **And many more...**

Total size: ~500-800 MB (includes development dependencies)

---

## 🎯 Next Steps After Setup

1. ✅ Application is running
2. ✅ Test with demo credentials
3. ✅ Explore the interface
4. 📚 Read full documentation in README.md
5. 🎨 Customize colors/branding (check theme.css)
6. 🚀 Build for production when ready

---

## 📞 Still Need Help?

1. Check browser console for errors (F12)
2. Check terminal for error messages
3. Review the full README.md
4. Ensure Node.js version is 18 or higher

---

## 🎉 You're All Set!

The hospital management system should now be running on your device. Enjoy exploring the application!

**Remember**: All data is stored in your browser's localStorage, so it will persist across sessions but won't sync across different browsers or devices.

---

**Dr Agarwal Eye Hospital**  
Chembur, Mumbai  
*Your Vision, Our Mission*
