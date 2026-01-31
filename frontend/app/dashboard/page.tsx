"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface Claim {
  _id: string;
  deal: {
    title: string;
    partner: string;
    category: string;
  };
  status: string;
  createdAt: string;
}

export default function Dashboard() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    // Decoding simple JWT token info from localStorage if stored, 
    // or we could fetch profile from backend
    fetchProfile(token);
    fetchClaims(token);
  }, []);

  const fetchProfile = async (token: string) => {
    // Usually there's a /me endpoint. If not, we use what's in local storage
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  };

  const fetchClaims = async (token: string) => {
    try {
      const res = await fetch("http://localhost:5000/api/claims/my", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        setClaims(data);
      }
    } catch (err) {
      console.error("Failed to fetch claims");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto"
      >
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Dashboard 📊</h1>
            <p className="text-gray-400">Manage your claims and startup benefits</p>
          </div>
          
          <div className="bg-gray-900 border border-gray-800 p-4 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold">
              {user?.name?.charAt(0) || "S"}
            </div>
            <div>
              <h3 className="font-bold">{user?.name || "Sandeep"}</h3>
              <span className={`text-xs px-2 py-0.5 rounded ${user?.verified ? 'bg-green-900/50 text-green-400' : 'bg-gray-800 text-gray-400'}`}>
                {user?.verified ? "Verified Founder" : "Standard User"}
              </span>
            </div>
          </div>
        </header>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Claimed Deals</h2>
          
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="bg-gray-900 h-24 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : claims.length === 0 ? (
            <div className="bg-gray-900/50 border border-dashed border-gray-800 rounded-3xl py-16 text-center">
              <p className="text-gray-500 mb-4">You haven't claimed any deals yet.</p>
              <button 
                onClick={() => router.push("/deals")}
                className="text-blue-400 font-medium hover:underline"
              >
                Browse available deals →
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {claims.map((claim) => (
                <motion.div
                  key={claim._id}
                  whileHover={{ x: 5 }}
                  className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4"
                >
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center text-2xl">
                      🚀
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{claim.deal?.title}</h3>
                      <p className="text-gray-400 text-sm">{claim.deal?.partner}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                    <div className="text-left md:text-right">
                      <span className="text-gray-500 text-xs block uppercase">Claimed On</span>
                      <span className="text-sm">{new Date(claim.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="text-right">
                      <span className={`px-4 py-1.5 rounded-full text-sm font-bold capitalize ${
                        claim.status === "approved" 
                        ? "bg-green-900/50 text-green-400" 
                        : "bg-amber-900/50 text-amber-400"
                      }`}>
                        {claim.status}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </motion.div>
    </div>
  );
}
