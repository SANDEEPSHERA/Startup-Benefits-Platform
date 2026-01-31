"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const categories = ["All", "Cloud", "Payments", "Productivity", "Marketing"];

interface Deal {
  _id: string;
  title: string;
  description: string;
  partner: string;
  locked: boolean;
  category: string;
  eligibility: string;
}

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchDeals();
  }, [filter]);

  const fetchDeals = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/deals?category=${filter}`);
      const data = await res.json();
      setDeals(data);
    } catch (err) {
      console.error("Failed to fetch deals");
    } finally {
      setLoading(false);
    }
  };

  const filteredDeals = deals.filter(deal => 
    deal.title.toLowerCase().includes(search.toLowerCase()) ||
    deal.partner.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8 pt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Exclusive Startup Deals
          </h1>
          <p className="text-gray-400">Unlock premium tools to accelerate your growth</p>
        </motion.div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between items-center">
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                  ? "bg-blue-600 text-white" 
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <input
            type="text"
            placeholder="Search deals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Deals Grid */}
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-gray-800 h-64 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredDeals.map((deal) => (
                <motion.div
                  key={deal._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5 }}
                  className="bg-gray-800 border border-gray-700 p-6 rounded-xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-semibold px-2 py-1 bg-blue-900/50 text-blue-300 rounded uppercase tracking-wider">
                        {deal.category}
                      </span>
                      {deal.locked && (
                        <span className="text-xs font-semibold px-2 py-1 bg-amber-900/50 text-amber-300 rounded flex items-center gap-1">
                          🔒 Locked
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                      {deal.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {deal.description}
                    </p>
                  </div>
                  
                  <Link 
                    href={`/deals/${deal._id}`}
                    className="w-full text-center bg-gray-700 hover:bg-blue-600 py-2 rounded-lg font-medium transition-all"
                  >
                    View Details
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && filteredDeals.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No deals found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
