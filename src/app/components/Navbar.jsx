import { Link } from "react-router";
import { Eye, LogIn, UserPlus, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function Navbar() {
  const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);
  const [signupDropdownOpen, setSignupDropdownOpen] = useState(false);
  const loginRef = useRef(null);
  const signupRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setLoginDropdownOpen(false);
      }
      if (signupRef.current && !signupRef.current.contains(event.target)) {
        setSignupDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Eye className="text-white w-8 h-8" />
            </div>
            <div>
              <span className="text-2xl text-gray-900 block">Dr Agarwal Eye Hospital</span>
              <span className="text-xs text-gray-600">Excellence in Eye Care</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-4">
            {/* Home Link */}
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2"
            >
              Home
            </Link>
            
            {/* Services Link - Disabled */}
            <span
              className="text-gray-400 cursor-not-allowed px-3 py-2"
              title="Coming soon"
            >
              Services
            </span>

            {/* Login Dropdown */}
            <div className="relative" ref={loginRef}>
              <button
                onClick={() => {
                  setLoginDropdownOpen(!loginDropdownOpen);
                  setSignupDropdownOpen(false);
                }}
                className="flex items-center gap-2 px-6 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border-2 border-blue-600"
              >
                <LogIn className="w-4 h-4" />
                Login
                <ChevronDown className={`w-4 h-4 transition-transform ${loginDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Login Dropdown Menu */}
              {loginDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                  <Link
                    to="/patient/login"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors text-green-700"
                    onClick={() => setLoginDropdownOpen(false)}
                  >
                    <div className="bg-green-100 p-1 rounded">
                      <LogIn className="w-4 h-4 text-green-600" />
                    </div>
                    Patient Login
                  </Link>
                  <div className="border-t border-gray-200 my-1"></div>
                  <Link
                    to="/doctor/login"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-blue-700"
                    onClick={() => setLoginDropdownOpen(false)}
                  >
                    <div className="bg-blue-100 p-1 rounded">
                      <LogIn className="w-4 h-4 text-blue-600" />
                    </div>
                    Doctor Login
                  </Link>
                </div>
              )}
            </div>

            {/* Sign Up Dropdown */}
            <div className="relative" ref={signupRef}>
              <button
                onClick={() => {
                  setSignupDropdownOpen(!signupDropdownOpen);
                  setLoginDropdownOpen(false);
                }}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <UserPlus className="w-4 h-4" />
                Sign Up
                <ChevronDown className={`w-4 h-4 transition-transform ${signupDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Sign Up Dropdown Menu */}
              {signupDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                  <Link
                    to="/patient/signup"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors text-green-700"
                    onClick={() => setSignupDropdownOpen(false)}
                  >
                    <div className="bg-green-100 p-1 rounded">
                      <UserPlus className="w-4 h-4 text-green-600" />
                    </div>
                    Patient Sign Up
                  </Link>
                  <div className="border-t border-gray-200 my-1"></div>
                  <Link
                    to="/doctor/signup"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-blue-700"
                    onClick={() => setSignupDropdownOpen(false)}
                  >
                    <div className="bg-blue-100 p-1 rounded">
                      <UserPlus className="w-4 h-4 text-blue-600" />
                    </div>
                    Doctor Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}