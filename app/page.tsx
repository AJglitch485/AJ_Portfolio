"use client";

import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi, I’m Ajo’s AI assistant. Ask me about skills, projects, experience, or contact info.",
    },
  ]);

  const [input, setInput] = useState("");

  function sendMessage() {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };

    const msg = input.toLowerCase();

    let response = "";

    if (msg.includes("skill")) {
      response =
        "Skills: IT support, troubleshooting, React, Next.js, networking, Microsoft Office, basic databases, AI concepts.";
    } else if (msg.includes("project")) {
      response =
        "Projects include: AI Hairdresser Booking System, IT Support Dashboard, and Portfolio Website.";
    } else if (msg.includes("experience")) {
      response =
        "Experience: Digital IT Technician at The Manchester College (2022–2025). Hardware, software, and system support.";
    } else if (msg.includes("contact")) {
      response =
        "Email: ajosamuel2006@gmail.com | Phone: +44 7471295402 | Location: Manchester, UK";
    } else {
      response =
        "Ask about skills, projects, experience, or contact details.";
    }

    const aiMsg = { role: "ai", text: response };

    setMessages([...messages, userMsg, aiMsg]);
    setInput("");
  }

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="px-10 py-16 border-b border-gray-800 space-y-4">
        <h1 className="text-5xl font-bold">
          Ajo Samuel Selva Emmanuel
        </h1>

        <p className="text-gray-400">
          IT Support • Web Development • AI Systems
        </p>

        <p className="text-gray-300 max-w-3xl">
          Recently graduated IT student with strong foundations in troubleshooting,
          system support, Microsoft Office, web development, and AI-assisted systems.
        </p>
      </section>

      {/* SKILLS */}
      <section className="px-10 py-10 border-b border-gray-800">
        <h2 className="text-2xl font-bold mb-6">Technical Skills</h2>

        <div className="grid md:grid-cols-3 gap-4 text-gray-300">

          <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl">
            <h3 className="font-bold">IT Support</h3>
            <p>Hardware setup, troubleshooting, system support</p>
          </div>

          <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl">
            <h3 className="font-bold">Web Development</h3>
            <p>HTML, CSS, JavaScript, React, Next.js</p>
          </div>

          <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl">
            <h3 className="font-bold">Databases</h3>
            <p>Basic MongoDB, CRUD operations understanding</p>
          </div>

          <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl">
            <h3 className="font-bold">Microsoft Office</h3>
            <p>Excel, Word, PowerPoint, Outlook</p>
          </div>

          <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl">
            <h3 className="font-bold">Networking</h3>
            <p>Connectivity troubleshooting, device configuration</p>
          </div>

          <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl">
            <h3 className="font-bold">AI Concepts</h3>
            <p>Chatbot logic, automation ideas, AI-assisted booking systems</p>
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-10 py-10 border-b border-gray-800">
        <h2 className="text-2xl font-bold mb-6">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="p-6 bg-gray-900 border border-gray-800 rounded-xl space-y-3">
            <h3 className="font-bold text-xl">AI Hairdresser Booking System</h3>
            <p className="text-gray-400">
              AI-powered booking system that suggests appointments and manages scheduling.
            </p>

            <button
              onClick={() =>
                alert("Demo: AI suggests Friday 2PM booking slot available.")
              }
              className="bg-white text-black px-4 py-2 rounded-xl"
            >
              View Project
            </button>
          </div>

          <div className="p-6 bg-gray-900 border border-gray-800 rounded-xl">
            <h3 className="font-bold text-xl">IT Support Dashboard</h3>
            <p className="text-gray-400 mt-2">
              System for tracking IT issues, tickets, and support requests.
            </p>
          </div>

          <div className="p-6 bg-gray-900 border border-gray-800 rounded-xl">
            <h3 className="font-bold text-xl">Portfolio Website</h3>
            <p className="text-gray-400 mt-2">
              Personal developer portfolio built with Next.js.
            </p>
          </div>

        </div>
      </section>

      {/* AI CHAT */}
      <section className="px-10 py-10 border-b border-gray-800">
        <h2 className="text-2xl font-bold mb-4">AI Assistant</h2>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 h-[350px] overflow-y-auto space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={m.role === "ai" ? "text-left" : "text-right"}>
              <span
                className={
                  m.role === "ai"
                    ? "bg-black px-3 py-2 rounded-xl inline-block text-gray-300"
                    : "bg-white text-black px-3 py-2 rounded-xl inline-block"
                }
              >
                {m.text}
              </span>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-3 bg-black border border-gray-700 rounded-xl"
            placeholder="Ask about skills, projects..."
          />

          <button
            onClick={sendMessage}
            className="bg-white text-black px-6 py-3 rounded-xl"
          >
            Send
          </button>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-10 py-10 border-b border-gray-800">
        <h2 className="text-2xl font-bold mb-4">Experience</h2>

        <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
          <h3 className="font-bold">
            The Manchester College (2022–2025)
          </h3>

          <p className="text-gray-400 mt-2">
            Digital IT Technician — hardware setup, troubleshooting, system support,
            Microsoft Office work, and connectivity resolution.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-10 py-10 space-y-2">
        <h2 className="text-2xl font-bold">Contact</h2>

        <p className="text-gray-300">📍 Manchester, UK</p>
        <p className="text-gray-300">📧 ajosamuel2006@gmail.com</p>
        <p className="text-gray-300">📞 +44 7471295402</p>
      </section>

    </main>
  );
}