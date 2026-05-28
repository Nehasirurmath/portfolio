import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useState } from "react";

export default function App() {
  const [showFullStackProjects, setShowFullStackProjects] = useState(false);
  const [showDataProjects, setShowDataProjects] = useState(false);
  const [showAirlineModal, setShowAirlineModal] = useState(false);
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [selectedDataProject, setSelectedDataProject] = useState(null);

  const dataProjectDetails = {
    "Data Profiler": {
      techStack: "Python, Pandas, FastAPI, React, and PostgreSQL.",
      summary:
        "Built a profiling solution to analyze dataset quality, detect anomalies, and generate quick health reports for downstream analytics.",
    },
    "Synthetic Data Generator": {
      techStack: "Python, Faker, Pandas, FastAPI, and React.",
      summary:
        "Developed a synthetic data generation tool to create realistic and privacy-safe datasets for testing, demos, and model experiments.",
    },
    "Schema Matcher": {
      techStack: "Python, FastAPI, PostgreSQL, and rule-based matching utilities.",
      summary:
        "Created a schema matching workflow to map source and target fields, reducing manual effort and improving migration consistency.",
    },
    "Insights IQ": {
      techStack: "React, FastAPI, SQL, and visualization libraries.",
      summary:
        "Implemented an insights platform that transformed raw data into interactive dashboards and actionable business intelligence.",
    },
    "Data Migration": {
      techStack: "Python, SQL, ETL pipelines, Databricks, and PostgreSQL.",
      summary:
        "Designed and executed data migration pipelines with validation checks to ensure accurate, reliable, and scalable data movement.",
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] via-[#1f2937] to-[#111827]">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-16 py-8">

        {/* Nav Links */}
        <div className="flex gap-10 text-slate-300 text-lg font-medium">
          <a href="#about" className="hover:text-amber-300 transition duration-300">
            About 
          </a>
          <a href="#projects" className="hover:text-amber-300 transition duration-300">
            Projects
          </a>
          <a href="#skills" className="hover:text-amber-300 transition duration-300">
            Skills
          </a>
          <a href="#contact" className="hover:text-amber-300 transition duration-300">
            Contact
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-6 text-2xl text-slate-100">
          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/neha-sirurmath-b229681b4"
            target="_blank"
            rel="noreferrer"
            className="hover:text-amber-300 transition duration-300"
          >
            <FaLinkedin />
          </a>
          {/* Gmail */}
          <a
            href="mailto:nehaajs2000@gmail.com"
            className="hover:text-amber-300 transition duration-300"
          >
            <FaEnvelope />
          </a>
        </div>
       
      </nav>

      {/* Hero Section */}
      <div className="flex items-center justify-center px-10 py-20">
        <div className="flex items-center gap-16 max-w-6xl w-full ">
          {/* Left Side - Photo */}
            <div>
              <img
                src="src/assets/profile.jpeg"
                alt="Neha"
                className="w-[350px] h-[450px] object-cover rounded-3xl shadow-2xl"
              />
            </div>
          {/* right Content */}
          <div className=" max-w-xl">
            
            {/* Name */}
            <h1 className="text-white text-7xl font-bold leading-tight mb-4">
              Neha Sirurmath
            </h1>

            {/* Profession */}
            <h2 className="text-emerald-300 text-3xl font-medium mb-6">
              Software Developer
            </h2>

            {/* Experience */}
            <p className="text-gray-300 text-xl mb-10">
              2.5 Years of Experience in AI, Full Stack Development,
              Data Engineering.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="bg-amber-400 hover:bg-amber-300 text-slate-900 px-10 py-4 rounded-2xl text-lg font-semibold transition duration-300 shadow-lg">
                Resume
              </button>
              <a
                href="#contact"
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-10 py-4 rounded-2xl text-lg font-medium transition duration-300 shadow-lg"
              >
                Get in Touch
              </a>
              <a
                href="#projects"
                className="border border-amber-300 text-amber-200 hover:bg-amber-300/10 px-10 py-4 rounded-2xl text-lg font-medium transition duration-300 shadow-lg"
              >
                View My Work
              </a>
            </div>
          </div>
        </div>  
      </div> 

      {/* About Section */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-10 py-32"
      >
        <div className="grid grid-cols-2 gap-20">
          {/* Left Side */}
          <div>
            <h2 className="text-white text-5xl font-bold">
              About Me
            </h2>
          </div>
          {/* Right Side */}
          <div>
            <p className="text-gray-300 text-xl leading-relaxed">
              I am a passionate programmer with a profound interest in genAI and full stack .Currently,I'm working as a software Developer at  Publicis Sapient with

              experience in AI-powered analytics platforms,

              full-stack development, database migration systems,

              and visualization workflows.
              <br /><br />
              In my free time, I enjoy watching series, listening to podcasts and videography
            </p>
          </div>
        </div>
      </section>
      
      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto px-10 py-24">
        <h2 className="text-white text-5xl font-bold mb-14">Projects</h2>

        {!showFullStackProjects && !showDataProjects ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <button
              type="button"
              onClick={() => {
                setShowFullStackProjects(true);
                setShowDataProjects(false);
                setShowAirlineModal(false);
                setShowFoodModal(false);
                setSelectedDataProject(null);
              }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-left hover:bg-emerald-500/10 transition duration-300"
            >
              <h3 className="text-emerald-200 text-3xl font-semibold mb-4">
                Full Stack Applications
              </h3>
              <p className="text-gray-300 text-lg">
                Showcasing end-to-end web applications built with modern frontend,
                backend, APIs, and databases.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowDataProjects(true);
                setShowFullStackProjects(false);
                setShowAirlineModal(false);
                setShowFoodModal(false);
                setSelectedDataProject(null);
              }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-left hover:bg-amber-500/10 transition duration-300"
            >
              <h3 className="text-amber-200 text-3xl font-semibold mb-4">
                Data Science &amp; Data Engineering
              </h3>
              <p className="text-gray-300 text-lg">
                Highlighting projects focused on analytics, machine learning,
                pipelines, and scalable data workflows.
              </p>
            </button>
          </div>
        ) : showFullStackProjects ? (
          <div>
            <button
              type="button"
              onClick={() => {
                setShowFullStackProjects(false);
                setShowDataProjects(false);
                setShowAirlineModal(false);
                setShowFoodModal(false);
                setSelectedDataProject(null);
              }}
              className="mb-6 text-emerald-200 hover:text-emerald-100 transition duration-300"
            >
              ← Back to Project Categories
            </button>

            <h3 className="text-white text-3xl font-semibold mb-8">
              Full Stack Applications
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <button
                type="button"
                onClick={() => setShowAirlineModal(true)}
                className="bg-emerald-500/10 border border-emerald-300/30 rounded-3xl p-6 text-left hover:bg-emerald-500/20 transition duration-300"
              >
                <img
                  src="/project-images/airline-cartoon.png"
                  alt="Cartoon airplane representing an airline management system"
                  className="mb-6 h-64 w-full rounded-2xl object-cover"
                />
                <h4 className="text-white text-2xl font-semibold mb-3">
                  Airline Management System
                </h4>
                <p className="text-gray-300 text-base">
                  Click to view tech stack and executive summary.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setShowFoodModal(true)}
                className="bg-orange-500/10 border border-orange-300/30 rounded-3xl p-6 text-left hover:bg-orange-500/20 transition duration-300"
              >
                <img
                  src="/project-images/food-cartoon.png"
                  alt="Cartoon burger representing a food ordering system"
                  className="mb-6 h-64 w-full rounded-2xl object-cover"
                />
                <h4 className="text-white text-2xl font-semibold mb-3">
                  Food Ordering System
                </h4>
                <p className="text-gray-300 text-base">
                  Click to view tech stack and executive summary.
                </p>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <button
              type="button"
              onClick={() => {
                setShowDataProjects(false);
                setSelectedDataProject(null);
              }}
              className="mb-6 text-amber-200 hover:text-amber-100 transition duration-300"
            >
              ← Back to Project Categories
            </button>

            <h3 className="text-white text-3xl font-semibold mb-8">
              Data Science &amp; Data Engineering
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <button
                type="button"
                onClick={() => setSelectedDataProject("Data Profiler")}
                className="bg-amber-500/10 border border-amber-300/30 rounded-3xl p-6 text-left hover:bg-amber-500/20 transition duration-300"
              >
                <img
                  src="/project-images/data-profiler-cartoon.png"
                  alt="Cartoon data profiler illustration"
                  className="mb-6 h-64 w-full rounded-2xl object-cover"
                />
                <h4 className="text-white text-2xl font-semibold">Data Profiler</h4>
              </button>
              <button
                type="button"
                onClick={() => setSelectedDataProject("Synthetic Data Generator")}
                className="bg-amber-500/10 border border-amber-300/30 rounded-3xl p-6 text-left hover:bg-amber-500/20 transition duration-300"
              >
                <img
                  src="/project-images/synthetic-data-cartoon.png"
                  alt="Cartoon synthetic data generator illustration"
                  className="mb-6 h-64 w-full rounded-2xl object-cover"
                />
                <h4 className="text-white text-2xl font-semibold">Synthetic Data Generator</h4>
              </button>
              <button
                type="button"
                onClick={() => setSelectedDataProject("Schema Matcher")}
                className="bg-amber-500/10 border border-amber-300/30 rounded-3xl p-6 text-left hover:bg-amber-500/20 transition duration-300"
              >
                <img
                  src="/project-images/schema-matcher-cartoon.png"
                  alt="Cartoon schema matcher illustration"
                  className="mb-6 h-64 w-full rounded-2xl object-cover"
                />
                <h4 className="text-white text-2xl font-semibold">Schema Matcher</h4>
              </button>
              <button
                type="button"
                onClick={() => setSelectedDataProject("Insights IQ")}
                className="bg-amber-500/10 border border-amber-300/30 rounded-3xl p-6 text-left hover:bg-amber-500/20 transition duration-300"
              >
                <img
                  src="/project-images/insights-iq-cartoon.png"
                  alt="Cartoon analytics dashboard illustration"
                  className="mb-6 h-64 w-full rounded-2xl object-cover"
                />
                <h4 className="text-white text-2xl font-semibold">Insights IQ</h4>
              </button>
              <button
                type="button"
                onClick={() => setSelectedDataProject("Data Migration")}
                className="bg-amber-500/10 border border-amber-300/30 rounded-3xl p-6 md:col-span-2 text-left hover:bg-amber-500/20 transition duration-300"
              >
                <img
                  src="/project-images/data-migration-cartoon.png"
                  alt="Cartoon data migration pipeline illustration"
                  className="mb-6 h-64 w-full rounded-2xl object-cover"
                />
                <h4 className="text-white text-2xl font-semibold">Data Migration</h4>
              </button>
            </div>
          </div>
        )}
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-10 py-24">
        <h2 className="text-white text-5xl font-bold mb-10">Contact</h2>

        <form className="max-w-2xl space-y-6">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-slate-200 text-lg font-medium mb-2"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Your name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-slate-400 outline-none transition duration-300 focus:border-emerald-300 focus:bg-white/10"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-slate-200 text-lg font-medium mb-2"
            >
              Your Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="your@email.com"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-slate-400 outline-none transition duration-300 focus:border-emerald-300 focus:bg-white/10"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-slate-200 text-lg font-medium mb-2"
            >
              Your Message
            </label>
            <textarea
              id="contact-message"
              rows="6"
              placeholder="Write your message"
              className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-slate-400 outline-none transition duration-300 focus:border-emerald-300 focus:bg-white/10"
            />
          </div>

          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-400 text-white px-10 py-4 rounded-2xl text-lg font-medium transition duration-300 shadow-lg"
          >
            Send Message
          </button>
        </form>
      </section>

      {showAirlineModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-emerald-300/30 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <h4 className="text-white text-3xl font-semibold">
                Airline Management System
              </h4>
              <button
                type="button"
                onClick={() => setShowAirlineModal(false)}
                className="text-gray-300 hover:text-white transition duration-300"
              >
                Close
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h5 className="text-emerald-200 text-lg font-semibold mb-2">
                  1. Tech Stack Used
                </h5>
                <p className="text-gray-300">
                  Springboot , Microservices , React, Mongodb.
                </p>
              </div>

              <div>
                <h5 className="text-emerald-200 text-lg font-semibold mb-2">
                  2. Executive Summary
                </h5>
                <p className="text-gray-300">
                  Built an airline management platform to manage flight schedules,
                  bookings, and passenger,admin workflows with a clean UI and reliable
                  backend services.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showFoodModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-orange-300/30 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <h4 className="text-white text-3xl font-semibold">
                Food Ordering System
              </h4>
              <button
                type="button"
                onClick={() => setShowFoodModal(false)}
                className="text-gray-300 hover:text-white transition duration-300"
              >
                Close
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h5 className="text-orange-200 text-lg font-semibold mb-2">
                  1. Tech Stack Used
                </h5>
                <p className="text-gray-300">
                  React, FastAPI, PostgreSQL, REST APIs, and Git.
                </p>
              </div>

              <div>
                <h5 className="text-orange-200 text-lg font-semibold mb-2">
                  2. Executive Summary
                </h5>
                <p className="text-gray-300">
                  Developed a food ordering platform with menu browsing, cart
                  management, and order tracking, backed by scalable APIs and
                  reliable database operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedDataProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-amber-300/30 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <h4 className="text-white text-3xl font-semibold">
                {selectedDataProject}
              </h4>
              <button
                type="button"
                onClick={() => setSelectedDataProject(null)}
                className="text-gray-300 hover:text-white transition duration-300"
              >
                Close
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h5 className="text-amber-200 text-lg font-semibold mb-2">
                  1. Tech Stack Used
                </h5>
                <p className="text-gray-300">
                  {dataProjectDetails[selectedDataProject].techStack}
                </p>
              </div>
              <div>
                <h5 className="text-amber-200 text-lg font-semibold mb-2">
                  2. Executive Summary
                </h5>
                <p className="text-gray-300">
                  {dataProjectDetails[selectedDataProject].summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
