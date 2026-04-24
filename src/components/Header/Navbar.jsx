"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShieldAlert, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Replace these with your actual auth logic (e.g., from NextAuth or a Context)
  const isLoggedIn = true; 
  const role = 'ADMIN'; 

  const toggleMenu = () => setIsOpen(!isOpen);

  // Navigation Arrays based on your project structure
  const publicLinks = [
    { name: 'About', href: '/about' },
    { name: 'How it Works', href: '/how-it-works' },
    { name: 'Criminals', href: '/criminals' },
    { name: 'Events', href: '/events' },
  ];

  const userLinks = [
    { name: 'Home Feed', href: '/home' },
    { name: 'Cyber Crimes', href: '/cyber-crimes' },
    { name: 'Submit Report', href: '/submit' },
    { name: 'Dashboard', href: '/dashboard' },
  ];

  const adminLinks = [
    { name: 'Approvals', href: '/admin/approvals' },
    { name: 'User Mgmt', href: '/admin/users' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black border-b border-white/10 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO */}
          <div className="shrink-0 flex items-center gap-2">
            <ShieldAlert className="text-red-600 w-7 h-7" />
            <Link href="/" className="text-2xl font-bold tracking-tighter text-white uppercase font-montserrat">
              Expose <span className="text-red-600">Criminal</span>
            </Link>
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {!isLoggedIn ? (
                // Public View
                publicLinks.map((link) => (
                  <Link key={link.name} href={link.href} className="text-gray-400 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                    {link.name}
                  </Link>
                ))
              ) : (
                // Logged In View
                <>
                  {userLinks.map((link) => (
                    <Link key={link.name} href={link.href} className="text-gray-400 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                      {link.name}
                    </Link>
                  ))}
                  {role === 'ADMIN' && adminLinks.map((link) => (
                    <Link key={link.name} href={link.href} className="text-red-500 hover:text-red-400 px-3 py-2 text-xs font-black uppercase tracking-widest border border-red-900/30 rounded-md">
                      Admin
                    </Link>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="hidden md:flex items-center gap-5">
            {!isLoggedIn ? (
              <>
                <Link href="/login" className="text-white text-sm font-medium hover:text-gray-300 transition">
                  Login
                </Link>
                <Link href="/register" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-sm text-sm font-bold transition uppercase tracking-tight">
                  Join the Watch
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-5 border-l border-white/20 pl-5">
                <Link href="/profile" className="text-gray-400 hover:text-white">
                  <User className="w-5 h-5" />
                </Link>
                <button className="text-gray-400 hover:text-red-600 transition">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* MOBILE TOGGLE */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-400 hover:text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isOpen && (
        <div className="md:hidden bg-black border-b border-white/10 px-4 pt-2 pb-6 space-y-1">
          {(isLoggedIn ? userLinks : publicLinks).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-white block px-3 py-4 text-lg font-medium border-b border-white/5"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          
          {isLoggedIn && role === 'ADMIN' && (
            <div className="pt-4 pb-2">
               <p className="text-[10px] text-red-600 font-bold uppercase tracking-[3px] mb-2 px-3">Admin Panel</p>
               {adminLinks.map((link) => (
                  <Link key={link.name} href={link.href} className="text-red-500 block px-3 py-2 text-sm font-bold" onClick={() => setIsOpen(false)}>
                    {link.name}
                  </Link>
               ))}
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-white/10">
            {!isLoggedIn ? (
              <div className="flex flex-col gap-3">
                <Link href="/login" className="text-center py-3 text-white border border-white/20">Login</Link>
                <Link href="/register" className="text-center py-3 bg-red-600 text-white font-bold">Register</Link>
              </div>
            ) : (
              <button className="w-full text-left text-red-500 font-bold px-3 py-2 flex items-center gap-2">
                <LogOut size={18} /> Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;