import React from "react";

function Footer() {
  return (
    <div className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm">
                ⚕️ <span className="font-semibold">Medical Disclaimer:</span>{" "}
                This tool is for educational and research purposes only. It is
                not FDA-approved and should not replace professional medical
                diagnosis.
              </p>
            </div>
            <div className="flex space-x-4">
              <a href="/privacy" className="text-sm hover:text-white">
                Privacy
              </a>
              <a href="/terms" className="text-sm hover:text-white">
                Terms
              </a>
              <a href="/contact" className="text-sm hover:text-white">
                Contact
              </a>
            </div>
          </div>
          <p className="text-xs text-center mt-4 text-gray-600">
            © 2025 Ez_k!11. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
