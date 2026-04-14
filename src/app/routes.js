import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Services } from "./components/Services";
import { DoctorLogin } from "./components/DoctorLogin";
import { PatientLogin } from "./components/PatientLogin";
import { DoctorSignup } from "./components/DoctorSignup";
import { PatientSignup } from "./components/PatientSignup";
import { DoctorDashboard } from "./components/DoctorDashboard";
import { PatientDashboard } from "./components/PatientDashboard";
import { AdminLogin } from "./components/AdminLogin";
import { AdminDashboard } from "./components/AdminDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "services", Component: Services },
      { path: "doctor/login", Component: DoctorLogin },
      { path: "doctor/signup", Component: DoctorSignup },
      { path: "doctor/dashboard", Component: DoctorDashboard },
      { path: "patient/login", Component: PatientLogin },
      { path: "patient/signup", Component: PatientSignup },
      { path: "patient/dashboard", Component: PatientDashboard },
      { path: "admin/comp", Component: AdminLogin },
      { path: "admin/comp/dashboard", Component: AdminDashboard },
    ],
  },
]);