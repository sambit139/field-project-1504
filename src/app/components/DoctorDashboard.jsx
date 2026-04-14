import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Eye, Calendar, Clock, Users, LogOut, CheckCircle, XCircle, Activity, User2, CalendarDays, TrendingUp, FileText, Phone, Mail, Loader, Plus, Trash2 } from "lucide-react";
import { Footer } from "./Footer";
import { doctorsAPI, appointmentsAPI, authAPI } from "../../utils/api.js";

export function DoctorDashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [doctorInfo, setDoctorInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [slotDate, setSlotDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [slotTime, setSlotTime] = useState("09:00");
  const [selectedTimes, setSelectedTimes] = useState(() => new Set());
  const [slotSaving, setSlotSaving] = useState(false);
  const [slotFeedback, setSlotFeedback] = useState("");

  const PRESET_TIMES = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00",
  ];

  const refreshDoctorProfile = async () => {
    const profileData = await doctorsAPI.getDoctorProfile();
    if (profileData.success && profileData.doctor) {
      setDoctorInfo(profileData.doctor);
    }
  };

  const togglePresetTime = (t) => {
    setSelectedTimes((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });
    setSlotFeedback("");
  };

  const addFreeSlots = async (slotsPayload) => {
    if (!slotsPayload.length) {
      setSlotFeedback("Choose at least one time.");
      return;
    }
    setSlotSaving(true);
    setSlotFeedback("");
    try {
      const res = await doctorsAPI.addSlots(slotsPayload);
      await refreshDoctorProfile();
      setSelectedTimes(new Set());
      setSlotFeedback(res.message || "Slots updated.");
    } catch (err) {
      setSlotFeedback(err.message || "Could not add slots.");
    } finally {
      setSlotSaving(false);
    }
  };

  const handleAddCustomSlot = () => {
    if (!slotDate || !slotTime) return;
    addFreeSlots([{ date: slotDate, time: slotTime }]);
  };

  const handleAddSelectedPresets = () => {
    if (!slotDate || selectedTimes.size === 0) {
      setSlotFeedback("Pick a date and select one or more times.");
      return;
    }
    const slotsPayload = [...selectedTimes].map((time) => ({ date: slotDate, time }));
    addFreeSlots(slotsPayload);
  };

  const handleRemoveFreeSlot = async (slotId) => {
    setSlotSaving(true);
    setSlotFeedback("");
    try {
      await doctorsAPI.removeSlot(slotId);
      await refreshDoctorProfile();
      setSlotFeedback("Slot removed.");
    } catch (err) {
      setSlotFeedback(err.message || "Could not remove slot.");
    } finally {
      setSlotSaving(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Check if user is authenticated
        if (!authAPI.isAuthenticated()) {
          navigate("/doctor-login");
          return;
        }

        // Fetch doctor profile
        const profileData = await doctorsAPI.getDoctorProfile();
        if (profileData.success && profileData.doctor) {
          setDoctorInfo(profileData.doctor);
        }

        // Fetch appointments
        const appointmentsData = await appointmentsAPI.getDoctorAppointments();
        if (appointmentsData.success && appointmentsData.appointments) {
          setAppointments(appointmentsData.appointments);
        }
      } catch (err) {
        console.error("Error fetching doctor data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    authAPI.logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header - Lighter */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <User2 className="text-blue-600 w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl text-gray-900">Doctor Dashboard</h1>
                  <p className="text-sm text-gray-600">
                    Welcome, Dr. {doctorInfo?.firstName} {doctorInfo?.lastName}
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all border border-gray-200"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {loading ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-center min-h-[50vh]">
          <div className="flex flex-col items-center gap-4">
            <Loader className="w-10 h-10 text-blue-600 animate-spin" />
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Stats Dashboard - Lighter */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-3xl text-gray-900">
                  {(doctorInfo?.appointmentSlots || []).filter((s) => s.isAvailable).length}
                </span>
              </div>
              <h3 className="text-gray-700 mb-1">Open Slots</h3>
              <p className="text-xs text-gray-500">Available for booking</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <CalendarDays className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-3xl text-gray-900">{appointments.length}</span>
              </div>
              <h3 className="text-gray-700 mb-1">Today's Appointments</h3>
              <p className="text-xs text-gray-500">Confirmed bookings</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-3xl text-gray-900">{appointments.length}</span>
              </div>
              <h3 className="text-gray-700 mb-1">Total Patients</h3>
              <p className="text-xs text-gray-500">Scheduled today</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-3xl text-gray-900">
                  {doctorInfo?.appointmentSlots && doctorInfo.appointmentSlots.length > 0
                    ? Math.round((appointments.length / doctorInfo.appointmentSlots.length) * 100)
                    : 0}%
                </span>
              </div>
              <h3 className="text-gray-700 mb-1">Capacity</h3>
              <p className="text-xs text-gray-500">Booking rate</p>
            </div>
          </div>

          {/* Add free slots — patients can only book times you open here */}
          <section
            id="free-slots"
            className="mb-8 bg-white rounded-2xl shadow-sm border border-gray-200 p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl text-gray-900 mb-1 flex items-center gap-2">
                  <Plus className="w-7 h-7 text-blue-600" />
                  Offer free slots
                </h2>
                <p className="text-sm text-gray-600">
                  Choose a date and times patients can book. Booked slots cannot be removed here.
                </p>
              </div>
            </div>

            {slotFeedback && (
              <div
                className={`mb-4 text-sm px-4 py-3 rounded-xl border ${
                  slotFeedback.includes("Could not") || slotFeedback.includes("Choose")
                    ? "bg-amber-50 border-amber-200 text-amber-900"
                    : "bg-green-50 border-green-200 text-green-800"
                }`}
              >
                {slotFeedback}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={slotDate}
                  onChange={(e) => {
                    setSlotDate(e.target.value);
                    setSlotFeedback("");
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={slotSaving}
                />

                <p className="text-sm font-medium text-gray-700 mt-6 mb-3">Quick pick times (tap to select several)</p>
                <div className="flex flex-wrap gap-2">
                  {PRESET_TIMES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => togglePresetTime(t)}
                      disabled={slotSaving}
                      className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                        selectedTimes.has(t)
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleAddSelectedPresets}
                  disabled={slotSaving || selectedTimes.size === 0}
                  className="mt-4 w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm font-medium"
                >
                  {slotSaving
                    ? "Saving…"
                    : selectedTimes.size === 0
                      ? "Select times above"
                      : `Add ${selectedTimes.size} free slot${selectedTimes.size !== 1 ? "s" : ""}`}
                </button>
              </div>

              <div className="border-t md:border-t-0 md:border-l border-gray-200 md:pl-8 pt-8 md:pt-0">
                <p className="text-sm font-medium text-gray-700 mb-2">Or pick a custom time</p>
                <input
                  type="time"
                  value={slotTime}
                  onChange={(e) => setSlotTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                  disabled={slotSaving}
                />
                <button
                  type="button"
                  onClick={handleAddCustomSlot}
                  disabled={slotSaving}
                  className="w-full px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-gray-300 text-sm font-medium"
                >
                  {slotSaving ? "Saving…" : "Add this slot"}
                </button>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Your open slots (available for booking)</h3>
              {(doctorInfo?.appointmentSlots || []).filter((s) => s.isAvailable).length === 0 ? (
                <p className="text-sm text-gray-500">No free slots yet. Add times above so patients can book.</p>
              ) : (
                <ul className="space-y-2 max-h-56 overflow-y-auto">
                  {(doctorInfo?.appointmentSlots || [])
                    .filter((s) => s.isAvailable)
                    .slice()
                    .sort((a, b) => {
                      const da = new Date(a.date).getTime();
                      const db = new Date(b.date).getTime();
                      if (da !== db) return da - db;
                      return String(a.time).localeCompare(String(b.time));
                    })
                    .map((slot) => (
                      <li
                        key={slot._id}
                        className="flex items-center justify-between gap-3 py-2 px-3 rounded-lg bg-green-50 border border-green-100"
                      >
                        <span className="text-sm text-gray-800">
                          <span className="font-medium">
                            {new Date(slot.date).toLocaleDateString(undefined, {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                          <span className="text-gray-500 mx-2">·</span>
                          <span>{slot.time}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveFreeSlot(slot._id)}
                          disabled={slotSaving}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg disabled:opacity-40"
                          title="Remove this free slot"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          </section>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Schedule Management - Lighter */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl text-gray-900 mb-1">Today's Schedule</h2>
                <p className="text-sm text-gray-600">Manage your appointments and availability</p>
              </div>
            </div>

            {/* Time Slots - Lighter */}
            <div className="space-y-3">
              {appointments.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600">No appointments scheduled for today</p>
                </div>
              ) : (
                appointments.map((appointment) => (
                  <div
                    key={appointment._id}
                    className="border-2 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 rounded-xl p-5 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        {/* Time Badge */}
                        <div className="px-5 py-2.5 rounded-xl bg-blue-600">
                          <span className="text-white">{appointment.time}</span>
                        </div>

                        {/* Patient Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg text-gray-900">
                              {appointment.patient.firstName} {appointment.patient.lastName}
                            </h3>
                            <span className="px-3 py-1 bg-blue-200 text-blue-800 text-xs rounded-full">
                              {appointment.patient.age} years
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{appointment.reason}</p>
                        </div>
                      </div>

                      {/* Status Icon & Action */}
                      <div className="flex items-center gap-3">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm hover:bg-blue-700 transition-colors">
                          View Details
                        </button>
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                          <Users className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Sidebar - Lighter */}
          <div className="space-y-6">
            {/* Upcoming Patients */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-lg text-gray-900">Today's Patients</h2>
                  <p className="text-xs text-gray-600">{appointments.length} scheduled</p>
                </div>
              </div>

              <div className="space-y-3">
                {appointments.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Calendar className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600">No appointments today</p>
                  </div>
                ) : (
                  appointments.map((appointment) => (
                    <div
                      key={appointment._id}
                      className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <User2 className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-gray-900 mb-1 truncate">
                            {appointment.patient.firstName} {appointment.patient.lastName}
                          </h3>
                          <p className="text-xs text-gray-600 mb-2">{appointment.reason}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <Clock className="w-3 h-3" />
                              {appointment.time}
                            </div>
                            <span className="text-gray-400">•</span>
                            <span className="text-xs text-gray-600">{appointment.patient.age} yrs</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Actions - Lighter */}
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl border border-blue-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-blue-700" />
                <h3 className="text-lg text-gray-900">Quick Actions</h3>
              </div>
              
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl hover:bg-gray-50 transition-all border border-gray-200 text-left">
                  <FileText className="w-5 h-5 text-gray-700" />
                  <span className="text-sm text-gray-700">View Patient Records</span>
                </button>
                
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("free-slots")?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                  className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl hover:bg-gray-50 transition-all border border-gray-200 text-left"
                >
                  <CalendarDays className="w-5 h-5 text-gray-700" />
                  <span className="text-sm text-gray-700">Add free slots</span>
                </button>
                
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl hover:bg-gray-50 transition-all border border-gray-200 text-left">
                  <Eye className="w-5 h-5 text-gray-700" />
                  <span className="text-sm text-gray-700">Hospital Overview</span>
                </button>
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-gray-900 mb-4">Need Support?</h3>
              <p className="text-sm text-gray-600 mb-4">Our admin team is here to help you</p>
              
              <div className="space-y-3">
                <a href="tel:+911234567890" className="flex items-center gap-3 text-sm text-gray-700 hover:text-blue-600 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>+91 123 456 7890</span>
                </a>
                <a href="mailto:admin@dragarwal.com" className="flex items-center gap-3 text-sm text-gray-700 hover:text-blue-600 transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>admin@dragarwal.com</span>
                </a>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-gray-900 mb-4">Today's Summary</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Total Slots</span>
                  <span className="text-gray-900">{doctorInfo?.appointmentSlots?.length || 0}</span>
                </div>
                
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Booked</span>
                  <span className="text-blue-600">{appointments.length}</span>
                </div>
                
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Available</span>
                  <span className="text-green-600">
                    {(doctorInfo?.appointmentSlots || []).filter((s) => s.isAvailable).length}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Utilization</span>
                  <span className="text-purple-600">
                    {doctorInfo?.appointmentSlots && doctorInfo.appointmentSlots.length > 0
                      ? Math.round((appointments.length / doctorInfo.appointmentSlots.length) * 100)
                      : 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        </main>
      )}

      <Footer />
    </div>
  );
}