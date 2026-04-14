import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { adminAPI } from "../../utils/api";

export function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({
    doctorsCount: 0,
    patientsCount: 0,
    appointmentsCount: 0,
  });

  useEffect(() => {
    const loadDashboard = async () => {
      if (!adminAPI.isAuthenticated()) {
        navigate("/admin/comp");
        return;
      }

      try {
        const response = await adminAPI.getDashboardData();
        if (response.success) {
          const dashboard = response.dashboard || {};
          setDoctors(dashboard.doctors || []);
          setPatients(dashboard.patients || []);
          setAppointments(dashboard.appointments || []);
          setStats(
            dashboard.stats || {
              doctorsCount: 0,
              patientsCount: 0,
              appointmentsCount: 0,
            }
          );
        } else {
          setError(response.error || "Failed to load admin dashboard");
        }
      } catch (err) {
        if (String(err.message || "").toLowerCase().includes("not authorized")) {
          adminAPI.logout();
          navigate("/admin/comp");
          return;
        }
        setError(err.message || "Failed to load admin dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    adminAPI.logout();
    navigate("/admin/comp");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-700">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow p-5 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 text-sm">Doctors, patients, and appointments overview</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 text-gray-700"
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow p-4">
            <p className="text-sm text-gray-500">Doctors</p>
            <p className="text-3xl text-blue-700">{stats.doctorsCount}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <p className="text-sm text-gray-500">Patients</p>
            <p className="text-3xl text-green-700">{stats.patientsCount}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <p className="text-sm text-gray-500">Appointments</p>
            <p className="text-3xl text-purple-700">{stats.appointmentsCount}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <section className="bg-white rounded-xl shadow p-4 xl:col-span-1">
            <h2 className="text-lg text-gray-900 mb-3">Doctor List</h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {doctors.length === 0 ? (
                <p className="text-sm text-gray-500">No doctors found</p>
              ) : (
                doctors.map((doctor) => (
                  <div key={doctor._id} className="border border-gray-200 rounded-lg p-3">
                    <p className="text-gray-900">
                      Dr. {doctor.firstName} {doctor.lastName}
                    </p>
                    <p className="text-sm text-blue-700">{doctor.specialization}</p>
                    <p className="text-xs text-gray-600">{doctor.email}</p>
                    <p className="text-xs text-gray-500">Phone: {doctor.phone}</p>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="bg-white rounded-xl shadow p-4 xl:col-span-1">
            <h2 className="text-lg text-gray-900 mb-3">Patient List</h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {patients.length === 0 ? (
                <p className="text-sm text-gray-500">No patients found</p>
              ) : (
                patients.map((patient) => (
                  <div key={patient._id} className="border border-gray-200 rounded-lg p-3">
                    <p className="text-gray-900">
                      {patient.firstName} {patient.lastName}
                    </p>
                    <p className="text-xs text-gray-600">{patient.email}</p>
                    <p className="text-xs text-gray-500">Age: {patient.age}</p>
                    <p className="text-xs text-gray-500">Phone: {patient.phone}</p>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="bg-white rounded-xl shadow p-4 xl:col-span-1">
            <h2 className="text-lg text-gray-900 mb-3">Appointments</h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {appointments.length === 0 ? (
                <p className="text-sm text-gray-500">No appointments found</p>
              ) : (
                appointments.map((appointment) => (
                  <div key={appointment._id} className="border border-gray-200 rounded-lg p-3">
                    <p className="text-sm text-gray-900">
                      Dr. {appointment.doctor?.firstName} {appointment.doctor?.lastName}
                    </p>
                    <p className="text-sm text-gray-800">
                      {appointment.patient?.firstName} {appointment.patient?.lastName}
                    </p>
                    <p className="text-xs text-gray-600">
                      {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                    </p>
                    <p className="text-xs text-gray-500">Status: {appointment.status}</p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
