import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Users, Calendar, Clock, LogOut, CheckCircle, XCircle, Eye, Search, Filter, CalendarDays, User, Stethoscope, ArrowRight, Phone, Mail } from "lucide-react";
import { Footer } from "./Footer";

export function PatientDashboard() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [myAppointments, setMyAppointments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("all");

  useEffect(() => {
    // Initialize mock doctors and slots
    const mockDoctors = [
      {
        id: "1",
        name: "Dr. Ramesh Agarwal",
        specialization: "Cataract Surgery",
        experience: "25 years",
        education: "MBBS, MS (Ophthalmology)",
        slots: [
          { id: "1", time: "09:00 AM", isAvailable: true },
          { id: "2", time: "10:00 AM", isAvailable: false },
          { id: "3", time: "11:00 AM", isAvailable: true },
          { id: "4", time: "02:00 PM", isAvailable: true },
        ],
      },
      {
        id: "2",
        name: "Dr. Priya Menon",
        specialization: "Retina Specialist",
        experience: "18 years",
        education: "MBBS, DNB (Ophthalmology)",
        slots: [
          { id: "5", time: "09:00 AM", isAvailable: true },
          { id: "6", time: "10:00 AM", isAvailable: true },
          { id: "7", time: "11:00 AM", isAvailable: false },
          { id: "8", time: "03:00 PM", isAvailable: true },
        ],
      },
      {
        id: "3",
        name: "Dr. Suresh Kumar",
        specialization: "Glaucoma Specialist",
        experience: "20 years",
        education: "MBBS, MS, FRCS",
        slots: [
          { id: "9", time: "10:00 AM", isAvailable: true },
          { id: "10", time: "11:00 AM", isAvailable: true },
          { id: "11", time: "02:00 PM", isAvailable: false },
          { id: "12", time: "04:00 PM", isAvailable: true },
        ],
      },
    ];
    setDoctors(mockDoctors);

    // Load appointments from localStorage
    const savedAppointments = localStorage.getItem("appointments");
    if (savedAppointments) {
      setMyAppointments(JSON.parse(savedAppointments));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userType");
    localStorage.removeItem("patientEmail");
    navigate("/");
  };

  const bookAppointment = (doctor, slot) => {
    const newAppointment = {
      id: Date.now().toString(),
      doctorName: doctor.name,
      specialization: doctor.specialization,
      time: slot.time,
      date: "March 24, 2026",
      status: "Confirmed"
    };

    const updatedAppointments = [...myAppointments, newAppointment];
    setMyAppointments(updatedAppointments);
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments));

    // Update slot availability
    setDoctors((prevDoctors) =>
      prevDoctors.map((d) =>
        d.id === doctor.id
          ? {
              ...d,
              slots: d.slots.map((s) =>
                s.id === slot.id ? { ...s, isAvailable: false } : s
              ),
            }
          : d
      )
    );

    setSelectedDoctor(null);
  };

  const cancelAppointment = (appointmentId) => {
    const updatedAppointments = myAppointments.filter(
      (apt) => apt.id !== appointmentId
    );
    setMyAppointments(updatedAppointments);
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments));
  };

  const specializations = ["all", ...new Set(doctors.map(d => d.specialization))];
  
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpec = selectedSpecialization === "all" || doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpec;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header - Lighter */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <User className="text-green-600 w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl text-gray-900">Welcome Back!</h1>
                  <p className="text-sm text-gray-600">
                    {localStorage.getItem("patientEmail")}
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
        {/* Stats Cards - Lighter */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CalendarDays className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-3xl text-gray-900">{myAppointments.length}</span>
            </div>
            <h3 className="text-gray-700 mb-1">My Appointments</h3>
            <p className="text-xs text-gray-500">Active bookings</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-3xl text-gray-900">{doctors.length}</span>
            </div>
            <h3 className="text-gray-700 mb-1">Specialists</h3>
            <p className="text-xs text-gray-500">Expert doctors available</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-3xl text-gray-900">
                {doctors.reduce((acc, doc) => acc + doc.slots.filter(s => s.isAvailable).length, 0)}
              </span>
            </div>
            <h3 className="text-gray-700 mb-1">Available Slots</h3>
            <p className="text-xs text-gray-500">Ready to book today</p>
          </div>
        </div>

        {/* My Appointments - Lighter */}
        {myAppointments.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="text-2xl text-gray-900">Your Upcoming Appointments</h2>
            </div>

            <div className="space-y-4">
              {myAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Eye className="w-7 h-7 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg text-gray-900">{appointment.doctorName}</h3>
                          <span className="px-3 py-1 bg-green-600 text-white text-xs rounded-full">
                            {appointment.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{appointment.specialization}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="w-4 h-4" />
                            {appointment.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {appointment.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => cancelAppointment(appointment.id)}
                      className="px-5 py-2.5 bg-white text-red-600 rounded-xl text-sm hover:bg-red-50 transition-colors border border-red-200"
                    >
                      Cancel Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Book Appointment Section - Lighter */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="mb-6">
            <h2 className="text-2xl text-gray-900 mb-2">Book an Appointment</h2>
            <p className="text-gray-600">Find the right specialist for your eye care needs</p>
          </div>

          {/* Search and Filter */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by doctor name or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                {specializations.map(spec => (
                  <option key={spec} value={spec}>
                    {spec === "all" ? "All Specializations" : spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Doctors Grid - Lighter */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="group bg-gradient-to-br from-blue-50 to-green-50 border-2 border-gray-200 rounded-2xl p-6 hover:border-blue-400 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => setSelectedDoctor(doctor)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Eye className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-right">
                    <div className="px-3 py-1.5 bg-green-600 text-white text-xs rounded-full inline-block">
                      {doctor.slots.filter((s) => s.isAvailable).length} slots available
                    </div>
                  </div>
                </div>
                
                <h3 className="text-lg text-gray-900 mb-1">{doctor.name}</h3>
                <p className="text-sm text-blue-600 mb-3">{doctor.specialization}</p>
                <div className="space-y-1 text-xs text-gray-600 mb-4">
                  <p>Experience: {doctor.experience}</p>
                  <p>{doctor.education}</p>
                </div>
                
                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl group-hover:bg-blue-700 transition-all shadow-sm">
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600">No doctors found matching your search</p>
            </div>
          )}

          {/* Help Section */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-2xl p-6">
            <h3 className="text-lg text-gray-900 mb-4">Need Help Choosing a Doctor?</h3>
            <p className="text-gray-600 mb-4">Our friendly staff is here to help you find the right specialist for your needs.</p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+911234567890" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>
              <a href="mailto:care@dragarwal.com" className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors border border-gray-300">
                <Mail className="w-4 h-4" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Slot Selection Modal - Lighter */}
        {selectedDoctor && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header - Lighter */}
              <div className="bg-gradient-to-r from-blue-100 to-green-100 p-8 rounded-t-3xl border-b border-gray-200">
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                      <Eye className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl text-gray-900 mb-1">{selectedDoctor.name}</h3>
                      <p className="text-gray-700 mb-2">{selectedDoctor.specialization}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span>{selectedDoctor.experience} experience</span>
                        <span>•</span>
                        <span>{selectedDoctor.education}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedDoctor(null)}
                    className="text-gray-500 hover:text-gray-700 hover:bg-white/50 p-2 rounded-lg transition-all"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-8">
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="w-5 h-5 text-gray-700" />
                  <h4 className="text-lg text-gray-900">Choose Your Time Slot</h4>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedDoctor.slots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() =>
                        slot.isAvailable && bookAppointment(selectedDoctor, slot)
                      }
                      disabled={!slot.isAvailable}
                      className={`group relative p-5 rounded-xl border-2 text-left transition-all ${
                        slot.isAvailable
                          ? "border-green-300 bg-gradient-to-br from-green-50 to-blue-50 hover:border-green-500 hover:shadow-md cursor-pointer"
                          : "border-gray-300 bg-gray-100 cursor-not-allowed opacity-60"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg text-gray-900">{slot.time}</span>
                        {slot.isAvailable ? (
                          <CheckCircle className="w-6 h-6 text-green-600 group-hover:scale-110 transition-transform" />
                        ) : (
                          <XCircle className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                      <p className={`text-sm ${slot.isAvailable ? "text-green-700" : "text-gray-500"}`}>
                        {slot.isAvailable ? "Available - Click to book" : "Already Booked"}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}