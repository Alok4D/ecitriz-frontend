"use client";

import Link from "next/link";
import { BiPhone, BiEnvelope } from "react-icons/bi";

export default function Footer() {



  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Left - Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <img src="/images/logo/image 3.svg" alt="footer-logo" className="w-full h-auto" />
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
              Our plans are designed to fit innovators at every stage—whether
              you&apos;re just exploring AI-assisted TRIZ tool
            </p>
          </div>

          {/* Middle - Features Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-lg">
              Features
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/triz"
                  className="text-gray-600 hover:text-orange-500 transition text-sm"
                >
                  Resource
                </Link>
              </li>
              <li>
                <Link
                  href="/project/existing"
                  className="text-gray-600 hover:text-orange-500 transition text-sm"
                >
                  My Project
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-gray-600 hover:text-orange-500 transition text-sm"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="text-gray-600 hover:text-orange-500 transition text-sm"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Right - Contact Info */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-lg">
              Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-600 text-sm">
                <BiPhone className="w-5 h-5" />
                <span>123 214 125</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 text-sm">
                <BiEnvelope className="w-5 h-5" />
                <span>shishimaru@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom - Copyright */}
        <div className="mt-12 pt-8 border-t border-orange-300">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © Copyright by . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
