# Quick Start Guide - Dr Agarwal Eye Hospital Management System

## 🚀 Run in 3 Simple Steps

### Step 1: Install pnpm (one-time setup)
```bash
npm install -g pnpm
```

### Step 2: Install Dependencies
```bash
pnpm install
```

### Step 3: Run the Application
```bash
pnpm dev
```

That's it! Open http://localhost:5173 in your browser.

---

## 🔐 Test Credentials

### Patient Account
- Email: `patient@test.com`
- Password: `password123`

### Doctor Account
- Email: `doctor@test.com`
- Password: `password123`

---

## 📋 Alternative Commands

If you prefer npm over pnpm:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## ⚠️ Troubleshooting

**Problem**: Port 5173 is already in use  
**Solution**: 
```bash
pnpm dev --port 3000
```

**Problem**: Module not found errors  
**Solution**:
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Problem**: Old cached content  
**Solution**: Clear browser cache or use incognito mode

---

## 📱 What You Can Do

### As a Patient:
1. Sign up with your details
2. Browse available doctors and time slots
3. Book appointments
4. View and manage your appointments

### As a Doctor:
1. Sign up with specialization details
2. Create time slots for appointments
3. View patient bookings
4. Manage your schedule

---

## 📞 Need More Help?

Check the full README.md file for detailed documentation.

---

**Hospital Location**: Chembur, Mumbai  
**Built with**: React + Vite + Tailwind CSS
