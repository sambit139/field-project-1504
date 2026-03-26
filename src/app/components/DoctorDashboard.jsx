import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Eye, Calendar, Clock, Users, LogOut, CheckCircle, XCircle, Activity, User2, CalendarDays, TrendingUp, FileText, Phone, Mail } from "lucide-react";
import { Footer } from "./Footer";

export function DoctorDashboard() {
  const navigate = useNavigate();
  const [slots, setSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState("today");

  useEffect(() => {
    // Initialize mock time slots
    const mockSlots = [
      { id: "1", time: "09:00 AM", isAvailable: true },
      { id: "2", time: "10:00 AM", isAvailable: false, patientName: "Rajesh Kumar", patientAge: 58, concern: "Cataract Checkup" },
      { id: "3", time: "11:00 AM", isAvailable: true },
      { id: "4", time: "12:00 PM", isAvailable: true },
      { id: "5", time: "02:00 PM", isAvailable: false, patientName: "Priya Sharma", patientAge: 42, concern: "Retinal Examination" },
      { id: "6", time: "03:00 PM", isAvailable: true },
      { id: "7", time: "04:00 PM", isAvailable: false, patientName: "Amit Patel", patientAge: 35, concern: "LASIK Consultation" },
      { id: "8", time: "05:00 PM", isAvailable: true },
    ];
    setSlots(mockSlots);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userType");
    localStorage.removeItem("doctorEmail");
    navigate("/");
  };

  const toggleSlotAvailability = (id) => {
    setSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === id && !slot.patientName
          ? { ...slot, isAvailable: !slot.isAvailable }
          : slot
      )
    );
  };

  const availableCount = slots.filter((s) => s.isAvailable).length;
  const bookedCount = slots.filter((s) => s.patientName).length;
  const upcomingAppointments = slots.filter((s) => s.patientName);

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
                    Welcome, Dr. {localStorage.getItem("doctorEmail")?.split('@')[0]}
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Dashboard - Lighter */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-3xl text-gray-900">{availableCount}</span>
            </div>
            <h3 className="text-gray-700 mb-1">Open Slots</h3>
            <p className="text-xs text-gray-500">Available for booking</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <CalendarDays className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-3xl text-gray-900">{bookedCount}</span>
            </div>
            <h3 className="text-gray-700 mb-1">Today's Appointments</h3>
            <p className="text-xs text-gray-500">Confirmed bookings</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-3xl text-gray-900">{bookedCount}</span>
            </div>
            <h3 className="text-gray-700 mb-1">Total Patients</h3>
            <p className="text-xs text-gray-500">Scheduled today</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-3xl text-gray-900">{Math.round((bookedCount / slots.length) * 100)}%</span>
            </div>
            <h3 className="text-gray-700 mb-1">Capacity</h3>
            <p className="text-xs text-gray-500">Booking rate</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Schedule Management - Lighter */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl text-gray-900 mb-1">Today's Schedule</h2>
                <p className="text-sm text-gray-600">Manage your appointments and availability</p>
              </div>
              
              <select 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="today">Today</option>
                <option value="tomorrow">Tomorrow</option>
                <option value="week">This Week</option>
              </select>
            </div>

            {/* Time Slots - Lighter */}
            <div className="space-y-3">
              {slots.map((slot) => (
                <div
                  key={slot.id}
                  onClick={() => toggleSlotAvailability(slot.id)}
                  className={`rounded-xl border-2 p-5 transition-all ${
                    slot.patientName
                      ? "border-blue-300 bg-gradient-to-r from-blue-50 to-indigo-50 cursor-default"
                      : slot.isAvailable
                      ? "border-green-300 bg-gradient-to-r from-green-50 to-emerald-50 cursor-pointer hover:border-green-400 hover:shadow-md"
                      : "border-gray-300 bg-gray-100 cursor-pointer hover:border-gray-400"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      {/* Time Badge */}
                      <div className={`px-5 py-2.5 rounded-xl ${
                        slot.patientName 
                          ? "bg-blue-600" 
                          : slot.isAvailable 
                          ? "bg-green-600" 
                          : "bg-gray-400"
                      }`}>
                        <span className="text-white">{slot.time}</span>
                      </div>

                      {/* Patient Info or Status */}
                      <div className="flex-1">
                        {slot.patientName ? (
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg text-gray-900">{slot.patientName}</h3>
                              <span className="px-3 py-1 bg-blue-200 text-blue-800 text-xs rounded-full">
                                {slot.patientAge} years
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">{slot.concern}</p>
                          </div>
                        ) : (
                          <div>
                            <p className="text-gray-900 mb-1">
                              {slot.isAvailable ? "Available Slot" : "Blocked Slot"}
                            </p>
                            <p className="text-sm text-gray-600">
                              {slot.isAvailable ? "Click to block this slot" : "Click to make available"}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Status Icon */}
                    <div className="flex items-center gap-3">
                      {slot.patientName ? (
                        <>
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm hover:bg-blue-700 transition-colors">
                            View Details
                          </button>
                          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                          </div>
                        </>
                      ) : slot.isAvailable ? (
                        <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 bg-gray-400 rounded-xl flex items-center justify-center">
                          <XCircle className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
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
                  <p className="text-xs text-gray-600">{bookedCount} scheduled</p>
                </div>
              </div>

              <div className="space-y-3">
                {upcomingAppointments.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Calendar className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600">No appointments today</p>
                  </div>
                ) : (
                  upcomingAppointments.map((slot) => (
                    <div
                      key={slot.id}
                      className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <User2 className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-gray-900 mb-1 truncate">{slot.patientName}</h3>
                          <p className="text-xs text-gray-600 mb-2">{slot.concern}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <Clock className="w-3 h-3" />
                              {slot.time}
                            </div>
                            <span className="text-gray-400">•</span>
                            <span className="text-xs text-gray-600">{slot.patientAge} yrs</span>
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
                
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl hover:bg-gray-50 transition-all border border-gray-200 text-left">
                  <CalendarDays className="w-5 h-5 text-gray-700" />
                  <span className="text-sm text-gray-700">Manage Schedule</span>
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
                  <span className="text-gray-900">{slots.length}</span>
                </div>
                
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Booked</span>
                  <span className="text-blue-600">{bookedCount}</span>
                </div>
                
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Available</span>
                  <span className="text-green-600">{availableCount}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Utilization</span>
                  <span className="text-purple-600">{Math.round((bookedCount / slots.length) * 100)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}