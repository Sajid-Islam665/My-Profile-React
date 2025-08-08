import React, { useState } from "react";

// Header Component
function Header({ name, title }) {
  return (
    <header className="p-4 bg-blue-600 text-white text-center rounded-b-2xl">
      <h1 className="text-3xl font-bold">{name}</h1>
      <p className="text-lg">{title}</p>
    </header>
  );
}

// About Component
function About({ bio }) {
  return (
    <section className="p-4">
      <h2 className="text-2xl font-semibold mb-2">About</h2>
      <p>{bio}</p>
    </section>
  );
}

// Skills Component
function Skills({ skills }) {
  return (
    <section className="p-4">
      <h2 className="text-2xl font-semibold mb-2">Skills</h2>
      <ul className="list-disc pl-6">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

// Contact Component with useState
function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent by ${email}: ${message}`);
    setEmail("");
    setMessage("");
  };

  return (
    <section className="p-4">
      <h2 className="text-2xl font-semibold mb-2">Contact</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="border p-2 rounded"
        ></textarea>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">
          Send
        </button>
      </form>
    </section>
  );
}

// Main App Component
export default function App() {
  return (
    <div className="max-w-2xl mx-auto shadow-lg rounded-2xl overflow-hidden">
      <Header name="Sajid Islam" title="Front End Developer" />
      <About bio="I am a dedicated Front End Developer who loves crafting visually appealing, user-friendly, and responsive websites. I specialize in turning design concepts into interactive, high-performance web experiences." />
      <Skills skills={["HTML", "CSS", "JavaScript", "React"]} />
      <Contact />
    </div>
  );
}
