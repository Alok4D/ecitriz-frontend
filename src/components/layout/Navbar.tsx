/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetMeUserQuery } from "@/lib/feature/Auth/authApi";
import UserProfilePill from "../shared/navbar/UserProfilePill";

export default function Navbar() {
  const pathname = usePathname();
  const isStudent = pathname.includes("user");

  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSubDropdown, setOpenSubDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ✅ fetch profile ONLY when authenticated
  const { data: meData, isLoading: meLoading } = useGetMeUserQuery(undefined, {
    skip: !isAuthenticated,
  });

  // ✅ normalize API response shapes
  const me = (meData as any)?.data?.data ?? (meData as any)?.data ?? meData;
  const meName = me?.firstName + " " + me?.lastName;
  const meEmail = me?.email;
  const meRole = me?.role;
  const meAvatar = me?.image;
  console.log(meName, meEmail, meAvatar, meRole);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);

    window.addEventListener("scroll", handleScroll);

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setOpenSubDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleDropdown = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setOpenSubDropdown(null);
  };

  return (
    <nav
      className={`bg-white/60 backdrop-blur-md border-b border-gray-200 transition-shadow duration-300 ${isScrolled ? "shadow-xs" : ""
        }`}
      ref={dropdownRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center">
              <img
                src="/images/logo/image 3.svg"
                alt="footer-logo"
                className="w-full h-auto"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center lg:space-x-8 space-x-2 md:space-x-4 text-nowrap">
            <Link
              href="/"
              className={`${pathname === "/" ? "text-orange-500" : "text-gray-700"
                } font-medium hover:text-orange-600 transition`}
            >
              Home
            </Link>

            {/* Resource Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("resource")}
                className={`flex items-center space-x-1 ${pathname.startsWith("/triz") ||
                  pathname.startsWith("/technicalparameters") ||
                  pathname.startsWith("/resource") ||
                  pathname.startsWith("/contradiction-matrix")
                  ? "text-orange-500"
                  : "text-gray-700"
                  } hover:text-orange-500 transition`}
              >
                <span>Resource</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {openDropdown === "resource" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg py-2 z-50"
                  >
                    <Link
                      href="/triz"
                      className="block px-4 py-2 hover:bg-gray-50 cursor-pointer"
                      onClick={() => setOpenDropdown(null)}
                    >
                      40 Triz Principles
                    </Link>
                    <Link
                      href="/technicalparameters"
                      className="block px-4 py-2 hover:bg-gray-50"
                      onClick={() => setOpenDropdown(null)}
                    >
                      39 Technical Parameters
                    </Link>
                    <Link
                      href="/contradiction-matrix"
                      className="block px-4 py-2 hover:bg-gray-50"
                      onClick={() => setOpenDropdown(null)}
                    >
                      Contradiction Matrix
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* My Project Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("project")}
                className={`flex items-center space-x-1 ${pathname.startsWith("/project") ? "text-orange-500" : "text-gray-700"
                  } hover:text-orange-500 transition`}
              >
                <span>My Project</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {openDropdown === "project" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 z-50"
                  >
                    {/* New Project */}
                    <div
                      className="relative px-4 py-2 hover:bg-gray-50 cursor-pointer flex justify-between items-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenSubDropdown(openSubDropdown === "newProject" ? null : "newProject");
                      }}
                    >
                      <span>New Project</span>
                      <span className="text-sm">›</span>

                      <AnimatePresence>
                        {openSubDropdown === "newProject" && (
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="absolute left-full top-0 ml-2 w-56 bg-white rounded-lg shadow-lg py-2"
                          >
                            <Link
                              href="/project/create?type=known-parameter"
                              className="block px-4 py-2 hover:bg-gray-50"
                              onClick={() => {
                                setOpenDropdown(null);
                                setOpenSubDropdown(null);
                              }}
                            >
                              Known Parameter
                            </Link>

                            <Link
                              href="/project/create?type=unknown-parameter"
                              className="block px-4 py-2 hover:bg-gray-50"
                              onClick={() => {
                                setOpenDropdown(null);
                                setOpenSubDropdown(null);
                              }}
                            >
                              Unknown Parameter
                            </Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Existing Project */}
                    <Link
                      href="/project/existing"
                      className="block px-4 py-2 hover:bg-gray-50"
                      onClick={() => setOpenDropdown(null)}
                    >
                      Existing Project
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/pricing"
              className={`${pathname === "/pricing" ? "text-orange-500" : "text-gray-700"} hover:text-orange-500 transition`}
            >
              Pricing
            </Link>
            <Link
              href="/about-us"
              className={`${pathname === "/about-us" ? "text-orange-500" : "text-gray-700"} hover:text-orange-500 transition`}
            >
              About Us
            </Link>
            <Link
              href="/contact-us"
              className={`${pathname === "/contact-us" ? "text-orange-500" : "text-gray-700"} hover:text-orange-500 transition`}
            >
              Contact Us
            </Link>
          </div>

          {/* Desktop Right Side */}
          {!isStudent && (
            <div className="hidden md:flex items-center space-x-4 pl-2">
              {isAuthenticated ? (
                <>
                  {/* ✅ Profile pill like screenshot */}
                  <div className="hidden lg:block">
                    {!meLoading && (
                      <UserProfilePill name={meName} avatarUrl={meAvatar} />
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="border-2 border-orange-500 text-orange-500 lg:px-6 md:px-1 px-2 py-2 text-nowrap rounded-lg font-medium hover:bg-orange-50 transition"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/sign-up"
                    className="bg-orange-500 text-white lg:px-6 md:px-1 px-2 py-2 text-nowrap rounded-lg font-medium hover:bg-orange-600 transition"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          )}

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">

              <Link
                href="/"
                className={`${pathname === "/" ? "text-orange-500" : "text-gray-700"} font-medium hover:text-orange-600 transition px-4 py-2`}
                onClick={closeMobileMenu}
              >
                Home
              </Link>

              {/* Mobile Resource Dropdown */}
              <div>
                <button
                  onClick={() => toggleDropdown("resource")}
                  className={`flex items-center justify-between w-full ${pathname.startsWith("/triz") ||
                    pathname.startsWith("/technicalparameters") ||
                    pathname.startsWith("/resource") ||
                    pathname.startsWith("/contradiction-matrix")
                    ? "text-orange-500"
                    : "text-gray-700"
                    } hover:text-orange-500 transition px-4 py-2`}
                >
                  <span>Resource</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${openDropdown === "resource" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {openDropdown === "resource" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="bg-gray-50 py-2 overflow-hidden"
                    >
                      <Link href="/triz" className="block px-8 py-2 hover:bg-gray-100" onClick={closeMobileMenu}>
                        40 Triz Principles
                      </Link>
                      <Link
                        href="/technicalparameters"
                        className="block px-8 py-2 hover:bg-gray-100"
                        onClick={closeMobileMenu}
                      >
                        39 Technical Parameters
                      </Link>
                      <Link
                        href="/contradiction-matrix"
                        className="block px-8 py-2 hover:bg-gray-100"
                        onClick={closeMobileMenu}
                      >
                        Contradiction Matrix
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Project Dropdown */}
              <div>
                <button
                  onClick={() => toggleDropdown("project")}
                  className={`flex items-center justify-between w-full ${pathname.startsWith("/project") ? "text-orange-500" : "text-gray-700"
                    } hover:text-orange-500 transition px-4 py-2`}
                >
                  <span>My Project</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${openDropdown === "project" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {openDropdown === "project" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="bg-gray-50 py-2 overflow-hidden"
                    >
                      <Link
                        href="/project/create?type=known-parameter"
                        className="block px-8 py-2 hover:bg-gray-100"
                        onClick={closeMobileMenu}
                      >
                        Known Parameter
                      </Link>
                      <Link
                        href="/project/create?type=unknown-parameter"
                        className="block px-8 py-2 hover:bg-gray-100"
                        onClick={closeMobileMenu}
                      >
                        Unknown Parameter
                      </Link>
                      <Link
                        href="/project/existing"
                        className="block px-8 py-2 hover:bg-gray-100"
                        onClick={closeMobileMenu}
                      >
                        Existing Project
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/pricing"
                className={`${pathname === "/pricing" ? "text-orange-500" : "text-gray-700"} hover:text-orange-500 transition px-4 py-2`}
                onClick={closeMobileMenu}
              >
                Pricing
              </Link>
              <Link
                href="/about-us"
                className={`${pathname === "/about-us" ? "text-orange-500" : "text-gray-700"} hover:text-orange-500 transition px-4 py-2`}
                onClick={closeMobileMenu}
              >
                About Us
              </Link>
              <Link
                href="/contact-us"
                className={`${pathname === "/contact-us" ? "text-orange-500" : "text-gray-700"} hover:text-orange-500 transition px-4 py-2`}
                onClick={closeMobileMenu}
              >
                Contact Us
              </Link>

              {/* Mobile Auth Buttons */}
              {!isStudent && (
                <div className="flex flex-col space-y-3 px-4 pt-0">
                  {isAuthenticated ? (
                    null
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="border-2 border-orange-500 border-t border-gray-200 text-orange-500 px-6 py-2 rounded-lg font-medium hover:bg-orange-50 transition text-center"
                        onClick={closeMobileMenu}
                      >
                        Log in
                      </Link>
                      <Link
                        href="/sign-up"
                        className="bg-orange-500 border-t border-gray-200 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-600 transition text-center"
                        onClick={closeMobileMenu}
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              )}

              {/* ✅ show profile on mobile when authenticated */}
              {isAuthenticated && !meLoading && !isStudent && (
                <div className="px-0">
                  <UserProfilePill name={meName} avatarUrl={meAvatar} />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
