import { Eye, Activity, Glasses, Microscope, Zap, HeartPulse, Shield, Sparkles, Phone, Mail, MapPin, Clock, Award, CheckCircle2, Star, Users, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Services() {
  const services = [
    {
      icon: Eye,
      title: "Cataract Surgery",
      description: "Restore your vision with our gentle, advanced cataract procedures. Our experienced surgeons use the latest technology to help you see clearly again.",
      image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      stats: "5000+ successful surgeries"
    },
    {
      icon: Glasses,
      title: "LASIK & Refractive Surgery",
      description: "Imagine waking up with clear vision! Our blade-free LASIK technology has helped thousands of people say goodbye to glasses.",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      stats: "98% patient satisfaction"
    },
    {
      icon: Activity,
      title: "Retina Care",
      description: "Your retina deserves expert care. We provide comprehensive treatment for diabetic retinopathy, macular degeneration, and other retinal conditions.",
      image: "https://images.unsplash.com/photo-1579154204845-c6e1f7d4b92f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      stats: "Specialized retina specialists"
    },
    {
      icon: Microscope,
      title: "Glaucoma Management",
      description: "Early detection saves sight. We offer the latest in glaucoma screening and treatment to protect your vision for years to come.",
      image: "https://images.unsplash.com/photo-1582560469781-1965b9af903d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      stats: "Advanced laser therapy"
    },
    {
      icon: Sparkles,
      title: "Cornea Transplant",
      description: "New hope for corneal clarity. Our skilled team performs advanced transplant surgeries with compassionate, personalized care.",
      image: "https://images.unsplash.com/photo-1631815588091-d1cdd8bbff52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      stats: "High success rates"
    },
    {
      icon: HeartPulse,
      title: "Pediatric Eye Care",
      description: "Your child's vision is precious. We make eye exams fun and comfortable while providing expert care for young eyes.",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      stats: "Child-friendly approach"
    },
    {
      icon: Zap,
      title: "Oculoplasty",
      description: "Beautiful, healthy eyes. From cosmetic enhancements to reconstructive surgery, we blend artistry with medical expertise.",
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      stats: "Aesthetic & functional"
    },
    {
      icon: Shield,
      title: "Comprehensive Eye Exams",
      description: "Prevention is better than cure. Our thorough eye exams catch problems early, keeping your eyes healthy for life.",
      image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      stats: "Complete health screening"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section - Lighter, more human */}
      <div className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-200 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-blue-100 mb-6">
              <Heart className="w-4 h-4 text-red-500" />
              <span className="text-sm text-gray-700">Caring for your vision since 1990</span>
            </div>
            
            <h1 className="text-5xl mb-6 text-gray-900 leading-tight">
              Expert Eye Care That Feels Like Family
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              At Dr Agarwal Eye Hospital, we combine world-class expertise with warm, personal care. 
              Your vision is our passion, and your comfort is our priority.
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-500">Experience</p>
                  <p className="text-gray-900">30+ Years</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-500">Patients Treated</p>
                  <p className="text-gray-900">50,000+</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-500">Patient Rating</p>
                  <p className="text-gray-900">4.9/5.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section - More human, lighter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 mb-4">How We Can Help You</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you need a routine checkup or specialized treatment, we're here to help you see life more clearly
          </p>
        </div>

        {/* Services Grid - Lighter cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            
            return (
              <div
                key={index}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  
                  {/* Stats Badge */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-gray-700 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      {service.stats}
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="text-lg text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
                  
                  <button className="text-blue-600 text-sm flex items-center gap-2 group/btn">
                    <span>Learn more</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Patient Testimonial Section */}
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-3xl p-8 md:p-12 mb-12">
          <div className="text-center mb-8">
            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-xl text-gray-700 italic mb-4 max-w-3xl mx-auto">
              "I was nervous about my cataract surgery, but Dr. Agarwal and the team made me feel so comfortable. 
              The results are amazing - I can see clearly again! Thank you for giving me back my independence."
            </p>
            <p className="text-gray-900">- Mrs. Lakshmi Iyer, Age 67</p>
            <p className="text-sm text-gray-600">Cataract Surgery Patient</p>
          </div>
        </div>
      </div>

      {/* Get In Touch Section - Lighter, warmer */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl text-gray-900 mb-6">We're Here to Help</h2>
              <p className="text-lg text-gray-600 mb-8">
                Have questions? Need to book an appointment? Our friendly team is ready to assist you. 
                We're committed to making your eye care experience comfortable and stress-free.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>Same-day appointments available</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>Insurance and payment plans accepted</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>Free parking and easy accessibility</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>Multi-language support available</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <h3 className="text-2xl text-gray-900 mb-6">Contact Information</h3>
              
              <div className="space-y-5">
                <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Call us anytime</p>
                    <p className="text-lg text-gray-900">+91 123 456 7890</p>
                    <p className="text-xs text-gray-500 mt-1">Mon-Sat: 9 AM - 6 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl border border-green-100">
                  <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Email us</p>
                    <p className="text-lg text-gray-900">care@dragarwal.com</p>
                    <p className="text-xs text-gray-500 mt-1">We reply within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-xl border border-purple-100">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Visit our clinic</p>
                    <p className="text-lg text-gray-900">Chembur, Mumbai</p>
                    <p className="text-xs text-gray-500 mt-1">Easy to reach by local transport</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-xl border border-orange-100">
                  <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Working hours</p>
                    <p className="text-lg text-gray-900">Mon-Sat: 9 AM - 6 PM</p>
                    <p className="text-xs text-gray-500 mt-1">Sunday: Closed</p>
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl hover:from-blue-700 hover:to-green-700 transition-all shadow-md">
                Book Your Appointment Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}