"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface Deal {
  _id: string;
  title: string;
  description: string;
  partner: string;
  locked: boolean;
  category: string;
  eligibility: string;
}

export default function DealDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      fetchDeal();
    }
  }, [id]);

  const fetchDeal = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/deals/${id}`);
      const data = await res.json();
      setDeal(data);
    } catch (err) {
      setError("Failed to load deal details");
    } finally {
      setLoading(false);
    }
  };

  const claimDeal = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    setClaiming(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch(`http://localhost:5000/api/claims/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to claim deal");
        return;
      }

      setMessage("Deal claimed successfully! Check your dashboard for updates. 🎉");
    } catch (err) {
      setError("An error occurred while claiming the deal.");
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold mb-4">Deal not found</h2>
        <button onClick={() => router.back()} className="text-blue-400 hover:underline">Go Back</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6 pt-24 flex justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl w-full bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700 p-8 flex items-end">
          <h1 className="text-3xl font-bold text-white drop-shadow-md">{deal.title}</h1>
        </div>

        <div className="p-8">
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
              <span className="text-gray-400 text-xs block mb-1">Partner</span>
              <span className="font-semibold">{deal.partner}</span>
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
              <span className="text-gray-400 text-xs block mb-1">Category</span>
              <span className="font-semibold">{deal.category}</span>
            </div>
            {deal.locked && (
              <div className="bg-amber-900/30 px-4 py-2 rounded-lg border border-amber-900/50">
                <span className="text-amber-400 text-xs block mb-1">Status</span>
                <span className="font-semibold text-amber-300 flex items-center gap-1">🔒 Verified Only</span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-2">About this deal</h2>
              <p className="text-gray-400 leading-relaxed">{deal.description}</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-2">Eligibility</h2>
              <div className="bg-blue-900/10 border border-blue-900/30 p-4 rounded-xl text-blue-200 text-sm">
                {deal.eligibility}
              </div>
            </section>

            {message && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-900/20 border border-green-500/50 text-green-400 p-4 rounded-xl"
              >
                {message}
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-900/20 border border-red-500/50 text-red-400 p-4 rounded-xl"
              >
                {error}
              </motion.div>
            )}

            <div className="pt-6 flex gap-4">
              <button
                onClick={claimDeal}
                disabled={claiming}
                className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all ${
                  claiming 
                  ? "bg-gray-700 cursor-not-allowed" 
                  : "bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/20"
                }`}
              >
                {claiming ? "Processing..." : "Claim Deal Now"}
              </button>
              
              <button 
                onClick={() => router.back()}
                className="px-6 py-4 rounded-xl bg-gray-800 border border-gray-700 font-semibold hover:bg-gray-700 transition-all"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
