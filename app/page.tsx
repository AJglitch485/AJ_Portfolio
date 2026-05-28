"use client";

import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi, I’m Ajo’s portfolio assistant. Ask me about skills, projects, experience, or contact details.",
    },
  ]);

  const [input, setInput] = useState("");

  function sendMessage() {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      text: input,
    };

    const lower = input.toLowerCase();

    let response = "";

    if (lower.includes("skill")) {
      response =
        "Ajo has beginner-level experience in IT support, troubleshooting, Microsoft Office, React, Next.js, and web development.";
    } else if (lower.includes("project")) {
      response =
        "Projects include a booking website concept, IT dashboard practice project, and a personal portfolio website.";
    } else if (lower.includes("experience")) {
      response =
        "Ajo completed college placements and projects involving IT support, troubleshooting, hardware setup, and beginner web development.";
    } else if (lower.includes("contact")) {
      response =
        "You can contact Ajo at ajosamuel2006@gmail.com.";
    } else {
      response =
        "Try asking about skills, projects, experience, or contact details.";
    }

    const aiMessage = {
      role: "assistant",
      text: response,
    };

    setMessages([...messages, userMessage, aiMessage]);
    setInput("");
  }

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="px-10 py-20 border-b border-gray-800">
        <div className="max-w-5xl mx-auto">

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Ajo Samuel Selva Emmanuel
          </h1>

          <p className="text-xl text-gray-400 mb-6">
            IT Graduate • Beginner Web Developer • Tech Enthusiast
          </p>

          <p className="text-gray-300 max-w-3xl leading-8">
            Recently graduated IT student with foundational knowledge in IT
            support, troubleshooting, Microsoft Office tools, and beginner web
            development. Gained hands-on experience through college projects and
            placement activities involving hardware setup, software support, and
            website creation. Passionate about learning new technologies and
            building practical digital solutions.
          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="#projects"
              className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:opacity-80 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-gray-600 px-6 py-3 rounded-xl hover:bg-gray-900 transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-10 py-16 border-b border-gray-800">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl font-bold mb-10">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-3">IT Support</h3>
              <p className="text-gray-400">
                Hardware setup, troubleshooting, software support, and user assistance.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-3">Web Development</h3>
              <p className="text-gray-400">
                HTML, CSS, JavaScript, React, Next.js, and responsive design basics.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-3">Databases</h3>
              <p className="text-gray-400">
                Basic understanding of databases and storing user information.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-3">Microsoft Office</h3>
              <p className="text-gray-400">
                Word, Excel, PowerPoint, Outlook, and document management.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-3">Networking</h3>
              <p className="text-gray-400">
                Basic connectivity troubleshooting and device setup.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-3">Currently Learning</h3>
              <p className="text-gray-400">
                Improving frontend development skills and learning modern web technologies.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="px-10 py-16 border-b border-gray-800"
      >
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl font-bold mb-10">
            Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {/* PROJECT 1 */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-xl mb-4">
                  Hairdresser Booking Website
                </h3>

                <p className="text-gray-400 mb-6">
                  Student concept project for a hairdresser booking website with
                  automated appointment suggestions and chatbot-style interaction.
                </p>
              </div>

              <button
                onClick={() =>
                  alert(
                    "Demo project: booking interface with simple assistant interaction."
                  )
                }
                className="bg-white text-black px-4 py-3 rounded-xl font-semibold hover:opacity-80 transition"
              >
                View Project
              </button>
            </div>

            {/* PROJECT 2 */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-4">
                IT Support Dashboard
              </h3>

              <p className="text-gray-400">
                Beginner IT support dashboard concept created to practice
                organisation, troubleshooting workflows, and interface design.
              </p>
            </div>

            {/* PROJECT 3 */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-4">
                Portfolio Website
              </h3>

              <p className="text-gray-400">
                Personal portfolio website built to improve frontend development
                skills using React, Next.js, and responsive web design concepts.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CHAT ASSISTANT */}
      <section className="px-10 py-16 border-b border-gray-800">
        <div className="max-w-4xl mx-auto">

          <h2 className="text-3xl font-bold mb-8">
            Portfolio Chat Assistant
          </h2>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 h-[400px] overflow-y-auto space-y-4">

            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.role === "assistant"
                    ? "text-left"
                    : "text-right"
                }
              >
                <span
                  className={
                    message.role === "assistant"
                      ? "inline-block bg-black border border-gray-700 text-gray-300 px-4 py-3 rounded-2xl"
                      : "inline-block bg-white text-black px-4 py-3 rounded-2xl"
                  }
                >
                  {message.text}
                </span>
              </div>
            ))}

          </div>

          <div className="flex gap-4 mt-6">
            <input
              type="text"
              placeholder="Ask about skills, projects, or experience..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none"
            />

            <button
              onClick={sendMessage}
              className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:opacity-80 transition"
            >
              Send
            </button>
          </div>

        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-10 py-16 border-b border-gray-800">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl font-bold mb-8">
            Experience
          </h2>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h3 className="font-bold text-xl mb-3">
              The Manchester College (2022 – 2025)
            </h3>

            <p className="text-gray-400 leading-7">
              Participated in placement activities and college projects involving
              basic IT support, troubleshooting, Microsoft Office tasks,
              hardware setup, and beginner web development practice.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-10 py-16">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl font-bold mb-8">
            Contact
          </h2>

          <div className="space-y-4 text-gray-300 text-lg">
            <p>📍 Manchester, UK</p>
            <p>📧 ajosamuel2006@gmail.com</p>
            <p>📞 +44 7471295402</p>
          </div>

        </div>
      </section>

    </main>
  );
}
