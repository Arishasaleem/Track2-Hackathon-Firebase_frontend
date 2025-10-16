"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const initialIncidents = [
  {
    id: "INC-001",
    type: "Medical",
    location: "North Bridge, Sector 12",
    priority: "High",
    status: "Dispatched",
    time: "2 mins ago",
  },
  {
    id: "INC-002",
    type: "Fire",
    location: "Market Road, Block A",
    priority: "Critical",
    status: "On Scene",
    time: "8 mins ago",
  },
  {
    id: "INC-003",
    type: "Police",
    location: "Mall Parking",
    priority: "Medium",
    status: "Pending",
    time: "12 mins ago",
  },
];

const starterMessages = [
  {
    id: 1,
    from: "bot",
    text: "👋 Emergency Dashboard online. How can I assist?",
  },
];

export default function EmergencyDashboard() {
  const [dark, setDark] = useState(true);
  const [incidents, setIncidents] = useState(initialIncidents);
  const [selectedIncident, setSelectedIncident] = useState<any>(null);
  const [filter, setFilter] = useState("All");

  const [chatOpen, setChatOpen] = useState(true);
  const [messages, setMessages] = useState(starterMessages);
  const [input, setInput] = useState("");
  const [botTyping, setBotTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement | null>(null);

  // ✅ Theme
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "light") setDark(false);
  }, []);
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // ✅ Auto-scroll chat
  useEffect(() => {
    if (!chatRef.current) return;
    chatRef.current.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, botTyping, chatOpen]);

  // ✅ Bot responses
  const botRespond = (userText: string) => {
    setBotTyping(true);
    const lower = userText.toLowerCase();
    let reply = "✅ Got it — dispatching the closest unit now.";
    if (lower.includes("ambulance") || lower.includes("medical"))
      reply = "🚑 Ambulance dispatched. ETA ~5 mins.";
    else if (lower.includes("fire") || lower.includes("smoke"))
      reply = "🚒 Fire & Rescue en route.";
    else if (lower.includes("police") || lower.includes("thief"))
      reply = "🚓 Police unit notified.";
    else if (lower.includes("status")) reply = "ℹ️ Nearest unit is en route.";

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), from: "bot", text: reply },
      ]);
      setBotTyping(false);
    }, 1000);
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;
    const msg = { id: Date.now(), from: "user", text: input.trim() };
    setMessages((prev) => [...prev, msg]);
    setInput("");
    setTimeout(() => botRespond(msg.text), 300);
  };

  // ✅ Incident actions
  const escalateIncident = (id: string) => {
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === id
          ? { ...inc, priority: "Critical", status: "Escalated" }
          : inc
      )
    );
  };
  const resolveIncident = (id: string) => {
    setIncidents((prev) => prev.filter((inc) => inc.id !== id));
    if (selectedIncident?.id === id) setSelectedIncident(null);
  };
  const resetIncidents = () => setIncidents(initialIncidents);

  const filteredIncidents = incidents.filter(
    (inc) => filter === "All" || inc.type === filter
  );

  return (
    <div
      className={`min-h-screen transition-colors ${
        dark ? "bg-[#070d1a] text-white" : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-white/10">
        <h1 className="font-extrabold text-xl sm:text-2xl text-cyan-400">
          🚨 Emergency Ops Dashboard
        </h1>
        <div className="flex gap-2">
          <button
            onClick={resetIncidents}
            className="px-3 py-1 rounded bg-red-500/30 text-red-200"
          >
            Reset
          </button>
          <button
            onClick={() => setDark((s) => !s)}
            className="px-3 py-1 rounded bg-white/10"
          >
            {dark ? "🌙" : "☀️"}
          </button>
        </div>
      </header>

      {/* Layout */}
      <main className="max-w-[1400px] mx-auto grid grid-cols-12 gap-4 sm:px-4 py-4">
        {/* Sidebar - New Incidents */}
        <aside className="col-span-12 md:col-span-3 space-y-4">
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md">
            <h3 className="text-lg font-semibold">New Incidents</h3>
            <div className="mt-3 space-y-2 max-h-[45vh] overflow-y-auto">
              {filteredIncidents.map((inc) => (
                <button
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-cyan-500/10 transition"
                >
                  <div className="font-semibold">
                    {inc.type} — {inc.priority}
                  </div>
                  <div className="text-xs text-slate-400">{inc.location}</div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main - Active Ops + Map */}
        <section className="col-span-12 md:col-span-6 space-y-6">
          {/* Active Operations */}
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md">
            <h3 className="text-lg font-bold mb-3">Active Operations</h3>
            <div className="space-y-2">
              {incidents.map((inc) => (
                <div
                  key={inc.id}
                  className="p-3 rounded-lg bg-white/5 flex justify-between items-center"
                >
                  <div>
                    <div className="font-semibold">
                      {inc.type} • {inc.location}
                    </div>
                    <div className="text-xs text-slate-400">
                      {inc.status} — {inc.time}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => escalateIncident(inc.id)}
                      className="px-2 py-1 text-xs bg-amber-500/30 text-amber-200 rounded"
                    >
                      Escalate
                    </button>
                    <button
                      onClick={() => resolveIncident(inc.id)}
                      className="px-2 py-1 text-xs bg-emerald-500/30 text-emerald-200 rounded"
                    >
                      Resolve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Map */}
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md">
            <h3 className="text-lg font-bold mb-3">Live Map</h3>
            <div className="w-full h-72 bg-slate-800/20 rounded-lg flex items-center justify-center">
              🗺️ Map Placeholder
            </div>
          </div>
        </section>

        {/* Right - Active Orders + Chat */}
        <aside className="col-span-12 md:col-span-3 space-y-4">
          {/* Active Orders */}
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md">
            <h3 className="text-lg font-semibold">Active Orders</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {incidents.map((inc) => (
                <li
                  key={inc.id}
                  className="p-2 rounded bg-white/5 flex justify-between"
                >
                  <span>
                    {inc.type} → {inc.location}
                  </span>
                  <span className="text-xs text-slate-400">{inc.priority}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Chat */}
          <AnimatePresence>
            {chatOpen && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                className="p-4 rounded-xl bg-white/10 backdrop-blur-xl h-[50vh] flex flex-col"
              >
                <div className="flex-1 overflow-auto space-y-2" ref={chatRef}>
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`p-2 rounded-lg max-w-[80%] ${
                        m.from === "user"
                          ? "ml-auto bg-cyan-500 text-white"
                          : "mr-auto bg-white/5 text-slate-200"
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                  {botTyping && (
                    <div className="p-2 bg-white/5 text-slate-400 rounded-lg">
                      Typing...
                    </div>
                  )}
                </div>
                <form onSubmit={handleSend} className="flex gap-2 mt-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 p-2 rounded bg-white/5 text-sm"
                    placeholder="Type emergency..."
                  />
                  <button
                    type="submit"
                    className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded"
                  >
                    Send
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </main>
    </div>
  );
}
