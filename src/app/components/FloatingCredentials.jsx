import { useState } from 'react';
import { X, User, Lock } from 'lucide-react';

export function FloatingCredentials() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 bg-white rounded-xl shadow-2xl border-2 border-blue-200 p-6 max-w-sm z-50">
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="mb-4">
        <h3 className="text-lg text-gray-900 mb-2">Demo Credentials</h3>
        <p className="text-sm text-gray-600">Use these credentials to test the system</p>
      </div>

      <div className="space-y-4">
        {/* Doctor Credentials */}
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h4 className="text-sm text-blue-900 mb-2 flex items-center gap-2">
            <User className="w-4 h-4" />
            Doctor Account
          </h4>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Email:</span>
              <code className="bg-white px-2 py-1 rounded text-blue-600">doctor@eye.com</code>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Password:</span>
              <code className="bg-white px-2 py-1 rounded text-blue-600">doctor123</code>
            </div>
          </div>
        </div>

        {/* Patient Credentials */}
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h4 className="text-sm text-green-900 mb-2 flex items-center gap-2">
            <User className="w-4 h-4" />
            Patient Account
          </h4>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Email:</span>
              <code className="bg-white px-2 py-1 rounded text-green-600">patient@eye.com</code>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Password:</span>
              <code className="bg-white px-2 py-1 rounded text-green-600">patient123</code>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 flex items-center gap-1">
          <Lock className="w-3 h-3" />
          For demonstration purposes only
        </p>
      </div>
    </div>
  );
}
