"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-gray-800 text-white px-10 py-4 flex justify-between items-center shadow-lg"
    >
      <Link href="/" className="flex items-center gap-2">
        <span className="text-2xl">🚀</span>
        <h1 className="font-bold text-xl tracking-tight bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          BenefitFlow
        </h1>
      </Link>

      <div className="flex items-center space-x-8">
        <Link href="/deals" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Deals</Link>
        
        {isLoggedIn ? (
          <>
            <Link href="/dashboard" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Dashboard</Link>
            <button 
              onClick={handleLogout}
              className="text-sm font-bold bg-gray-800 hover:bg-red-900/30 hover:text-red-400 px-4 py-2 rounded-lg border border-gray-700 transition-all"
            >
              Logout
            </button>
          </>
        ) : (
          <Link href="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm font-bold bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-lg transition-all shadow-lg shadow-blue-900/20"
            >
              Sign In
            </motion.button>
          </Link>
        )}
      </div>
    </motion.nav>
  );
}

