import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { Features } from "./Features";
import { Footer } from "./Footer";
import { FloatingCredentials } from "./FloatingCredentials";

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section with Background Image */}
      <HeroSection />

      {/* Main Content */}
      <main className="bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Features */}
          <Features />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Credentials */}
      <FloatingCredentials />
    </div>
  );
}
