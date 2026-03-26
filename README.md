# Dr Agarwal Eye Hospital Management System

A comprehensive hospital management system built with React and Vite, featuring separate authentication flows for doctors and patients, appointment management, and a modern, professional UI.

## Features

- 🏥 **Patient Portal**: Patient registration, login, and dashboard with appointment booking
- 👨‍⚕️ **Doctor Portal**: Doctor registration, login, and dashboard with slot management
- 📅 **Appointment Management**: Doctors can create time slots, patients can book appointments
- 🎨 **Modern UI**: Professional design with eye hospital-specific branding (blue and green color schemes)
- 💾 **Data Persistence**: LocalStorage for managing user data and appointments
- 🔐 **Secure Authentication**: Separate login flows for doctors and patients
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technologies Used

- **React 18.3.1** - UI library
- **Vite 6.3.5** - Build tool and development server
- **React Router 7.13.0** - Client-side routing
- **Tailwind CSS 4.1.12** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Material-UI** - Additional UI components
- **LocalStorage** - Client-side data persistence

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **pnpm** (recommended)

To check if Node.js and npm are installed:
```bash
node --version
npm --version
```

## Installation & Setup

### Step 1: Download/Clone the Project

If you received this as a zip file, extract it to your desired location.

### Step 2: Install pnpm (Recommended)

This project uses pnpm for faster and more efficient package management. Install it globally:

```bash
npm install -g pnpm
```

### Step 3: Install Dependencies

Navigate to the project directory and install all dependencies:

```bash
cd dr-agarwal-hospital
pnpm install
```

**Alternative using npm:**
```bash
npm install
```

> **Note**: The first installation may take a few minutes as it downloads all required packages.

## Running the Application

### Development Mode

To start the development server:

```bash
pnpm dev
```

**Alternative using npm:**
```bash
npm run dev
```

This will start the application on `http://localhost:5173` (or another port if 5173 is busy).

You should see output like:
```
  VITE v6.3.5  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

Open your browser and navigate to `http://localhost:5173` to view the application.

### Production Build

To create an optimized production build:

```bash
pnpm build
```

**Alternative using npm:**
```bash
npm run build
```

This will generate a `dist` folder with the production-ready files.

### Preview Production Build

To preview the production build locally:

```bash
pnpm preview
```

## Project Structure

```
dr-agarwal-hospital/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── DoctorDashboard.jsx       # Doctor dashboard with slot management
│   │   │   ├── DoctorLogin.jsx           # Doctor login page
│   │   │   ├── DoctorSignup.jsx          # Doctor registration
│   │   │   ├── Features.jsx              # Features section
│   │   │   ├── FloatingCredentials.jsx   # Demo credentials display
│   │   │   ├── Footer.jsx                # Footer component
│   │   │   ├── HeroSection.jsx           # Hero section with banner
│   │   │   ├── Home.jsx                  # Home page
│   │   │   ├── Navbar.jsx                # Navigation bar with login dropdowns
│   │   │   ├── PatientDashboard.jsx      # Patient dashboard with appointments
│   │   │   ├── PatientLogin.jsx          # Patient login page
│   │   │   ├── PatientSignup.jsx         # Patient registration
│   │   │   ├── Root.jsx                  # Root layout component
│   │   │   ├── Services.jsx              # Services page
│   │   │   └── ui/                       # Reusable UI components
│   │   ├── App.jsx                       # Main App component
│   │   └── routes.js                     # React Router configuration
│   └── styles/
│       ├── index.css                     # Main CSS file
│       ├── tailwind.css                  # Tailwind CSS imports
│       └── theme.css                     # Custom theme variables
├── package.json                          # Project dependencies
├── vite.config.ts                        # Vite configuration
└── README.md                             # This file
```

## Demo Credentials

The application includes a floating credentials component for testing. You can use these credentials to log in:

### Patient Login
- **Email**: `patient@test.com`
- **Password**: `password123`

### Doctor Login
- **Email**: `doctor@test.com`
- **Password**: `password123`

Or you can create your own accounts using the signup forms!

## Features Overview

### For Patients:
1. **Sign Up**: Create a new patient account
2. **Log In**: Access your patient dashboard
3. **Book Appointments**: View available doctor slots and book appointments
4. **View Appointments**: See your upcoming appointments
5. **Cancel Appointments**: Cancel bookings if needed

### For Doctors:
1. **Sign Up**: Create a new doctor account with specialization
2. **Log In**: Access your doctor dashboard
3. **Manage Slots**: Create appointment time slots
4. **View Appointments**: See all booked appointments
5. **View Patients**: See which patients have booked with you

## Key Pages

- **Home** (`/`) - Landing page with hero section and features
- **Services** (`/services`) - Detailed services offered by the hospital
- **Patient Login** (`/patient/login`) - Patient authentication
- **Patient Signup** (`/patient/signup`) - Patient registration
- **Patient Dashboard** (`/patient/dashboard`) - Patient appointments and booking
- **Doctor Login** (`/doctor/login`) - Doctor authentication
- **Doctor Signup** (`/doctor/signup`) - Doctor registration
- **Doctor Dashboard** (`/doctor/dashboard`) - Doctor slot and appointment management

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port. You can also specify a custom port:

```bash
pnpm dev --port 3000
```

### Module Not Found Errors

If you encounter module not found errors, try:

```bash
# Delete node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Clear Browser Cache

If you see old/cached content, clear your browser cache or open in incognito mode.

## Data Persistence

All data (users, appointments, slots) is stored in browser's `localStorage`. This means:

- Data persists across page refreshes
- Data is specific to each browser
- Clearing browser data will reset the application
- Data is not shared across different devices or browsers

## Hospital Information

**Dr Agarwal Eye Hospital**
- **Location**: Chembur, Mumbai
- **Services**: Comprehensive eye care including cataract surgery, LASIK, retina care, glaucoma treatment, and more
- **Specialization**: Leading excellence in ophthalmology

## Browser Compatibility

The application works best on modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Need Help?

If you encounter any issues:
1. Check that all dependencies are installed correctly
2. Ensure you're using Node.js version 18 or higher
3. Try clearing node_modules and reinstalling
4. Check the browser console for error messages

## Development Notes

- The project uses JavaScript (converted from TypeScript)
- Modular component-based architecture
- Tailwind CSS for styling
- React Router for navigation
- LocalStorage for data persistence

## License

This project is for educational and demonstration purposes.

---

**Built with ❤️ for Dr Agarwal Eye Hospital, Chembur, Mumbai**
