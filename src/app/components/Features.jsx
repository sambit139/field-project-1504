import { Eye, Calendar, Award, Users, ShieldCheck, Clock } from "lucide-react";

export function Features() {
  return (
    <div className="space-y-12">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-4xl text-gray-900 mb-4">Our Services & Specialties</h2>
        <p className="text-xl text-gray-600">Comprehensive Eye Care Solutions for All Your Vision Needs</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex justify-center mb-4">
            <Eye className="w-12 h-12 text-blue-600" />
          </div>
          <h4 className="text-xl text-gray-900 mb-2 text-center">Advanced Eye Care</h4>
          <p className="text-gray-600 text-center">
            State-of-the-art diagnostics and treatment for all eye conditions including cataract, glaucoma, and retinal diseases
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex justify-center mb-4">
            <Award className="w-12 h-12 text-blue-600" />
          </div>
          <h4 className="text-xl text-gray-900 mb-2 text-center">Expert Surgeons</h4>
          <p className="text-gray-600 text-center">
            World-class ophthalmologists with decades of combined experience in LASIK, cataract surgery, and vision correction
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex justify-center mb-4">
            <Calendar className="w-12 h-12 text-blue-600" />
          </div>
          <h4 className="text-xl text-gray-900 mb-2 text-center">Easy Appointments</h4>
          <p className="text-gray-600 text-center">
            Book your consultation online with our specialists and get same-day appointments for urgent eye care needs
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex justify-center mb-4">
            <ShieldCheck className="w-12 h-12 text-blue-600" />
          </div>
          <h4 className="text-xl text-gray-900 mb-2 text-center">Quality Assurance</h4>
          <p className="text-gray-600 text-center">
            ISO certified hospital with international standards in patient safety, hygiene, and treatment protocols
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex justify-center mb-4">
            <Users className="w-12 h-12 text-blue-600" />
          </div>
          <h4 className="text-xl text-gray-900 mb-2 text-center">Patient-Centric Care</h4>
          <p className="text-gray-600 text-center">
            Personalized treatment plans with comprehensive pre and post-operative care for optimal recovery
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex justify-center mb-4">
            <Clock className="w-12 h-12 text-blue-600" />
          </div>
          <h4 className="text-xl text-gray-900 mb-2 text-center">24/7 Emergency Care</h4>
          <p className="text-gray-600 text-center">
            Round-the-clock emergency services for eye injuries, sudden vision loss, and critical eye conditions
          </p>
        </div>
      </div>
    </div>
  );
}
