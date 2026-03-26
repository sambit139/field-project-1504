import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Link } from "react-router";

export function HeroSection() {
  return (
    <div className="relative h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1663151064065-cb334788f77d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWUlMjBob3NwaXRhbCUyMG9waHRoYWxtb2xvZ3klMjBjbGluaWN8ZW58MXx8fHwxNzc0MDc5NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Eye Hospital Medical Team"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/70"></div>
      </div>

      {/* Welcome Message */}
      <div className="relative h-full flex items-center justify-center">
        <div className="text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl text-white mb-6">
            Welcome to Dr Agarwal Eye Hospital
          </h1>
          <p className="text-2xl text-white/90 mb-8">
            Your Vision, Our Mission - Leading Excellence in Ophthalmology and Eye Care
          </p>
          <div className="flex gap-4 justify-center">
            {/* Our Services button disabled as requested */}
            {/* <Link
              to="/services"
              className="px-8 py-4 bg-blue-600 text-white text-lg rounded-lg hover:bg-blue-700 transition-colors"
            >
              Our Services
            </Link> */}
            <a
              href="#contact"
              className="px-8 py-4 bg-white text-blue-600 text-lg rounded-lg hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}