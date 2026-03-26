# Setup Checklist ✅

## Before You Start

- [ ] Node.js installed (version 18+)
  - Check: Open terminal and run `node --version`
  - If not installed, download from: https://nodejs.org/

- [ ] npm installed (comes with Node.js)
  - Check: Run `npm --version`

- [ ] Terminal/Command Prompt open
  - Windows: Press `Win + R`, type `cmd`
  - Mac: Press `Cmd + Space`, type `terminal`

---

## Installation Steps

- [ ] **Step 1**: Navigate to project folder
  ```bash
  cd path/to/dr-agarwal-hospital
  ```

- [ ] **Step 2**: Install pnpm
  ```bash
  npm install -g pnpm
  ```

- [ ] **Step 3**: Install dependencies
  ```bash
  pnpm install
  ```
  ⏱️ This takes 3-5 minutes

- [ ] **Step 4**: Start development server
  ```bash
  pnpm dev
  ```

- [ ] **Step 5**: Open browser to `http://localhost:5173`

---

## Verify It's Working

- [ ] Browser shows the hospital homepage
- [ ] Navigation bar is visible at top
- [ ] "Login" button in navbar works
- [ ] No errors in browser console (F12)
- [ ] Can click around and navigate

---

## Test Features

### Test Patient Features
- [ ] Click "Login" → "Patient Login"
- [ ] Enter email: `patient@test.com`
- [ ] Enter password: `password123`
- [ ] Click login
- [ ] Patient dashboard loads
- [ ] Can see "Book Appointment" section
- [ ] Can logout

### Test Doctor Features
- [ ] Click "Login" → "Doctor Login"
- [ ] Enter email: `doctor@test.com`
- [ ] Enter password: `password123`
- [ ] Click login
- [ ] Doctor dashboard loads
- [ ] Can see "Manage Slots" section
- [ ] Can logout

### Test Signup
- [ ] Try creating a new patient account
- [ ] Try creating a new doctor account
- [ ] New accounts work for login

---

## Common Commands Reference

```bash
# Start development server
pnpm dev

# Stop server
Ctrl + C (in terminal)

# Build for production
pnpm build

# Preview production build
pnpm preview

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

## Files You Should See

In project root:
- ✅ `package.json` - Dependencies
- ✅ `index.html` - Entry HTML
- ✅ `vite.config.ts` - Vite config
- ✅ `README.md` - Documentation
- ✅ `src/` folder - Source code

In `src/` folder:
- ✅ `main.jsx` - JavaScript entry
- ✅ `app/` folder - Components
- ✅ `styles/` folder - CSS files

---

## Quick Troubleshooting

### Issue: Can't run commands
- [ ] Node.js installed?
- [ ] Terminal in correct folder?
- [ ] Restart terminal after installing Node.js

### Issue: Port 5173 in use
- [ ] Try different port: `pnpm dev --port 3000`

### Issue: Blank page
- [ ] Check browser console (F12)
- [ ] Check terminal for errors
- [ ] Try hard refresh (Ctrl + F5)

### Issue: Old content showing
- [ ] Clear browser cache
- [ ] Or use incognito mode
- [ ] Or hard refresh (Ctrl + F5)

---

## Success Indicators ✨

You'll know it's working when:
- ✅ Terminal shows "VITE v6.3.5 ready"
- ✅ Browser displays hospital homepage
- ✅ No red errors in terminal
- ✅ No red errors in browser console
- ✅ Can login with demo credentials
- ✅ Can navigate between pages

---

## Next Steps

After setup is complete:
1. ✅ Explore the application
2. ✅ Test all features
3. ✅ Read full README.md
4. ✅ Customize if needed
5. ✅ Build for production when ready

---

## Need Help?

📚 Read these files:
- `HOW_TO_RUN.txt` - Simple instructions
- `QUICK_START.md` - Quick reference
- `SETUP_INSTRUCTIONS.md` - Detailed guide
- `README.md` - Complete documentation

---

**Once all checkboxes are ✅, you're ready to use the application!**

---

Dr Agarwal Eye Hospital  
Chembur, Mumbai  
*Your Vision, Our Mission*
