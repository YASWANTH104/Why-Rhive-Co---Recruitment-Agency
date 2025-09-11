import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase/firebase";
import ScrollAnimation from "./components/ScrollAnimation";

const PostJob = () => {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [salary, setSalary] = useState("");
  const [type, setType] = useState("Full-time");
  const [logoUrl, setLogoUrl] = useState("");
  const [skills, setSkills] = useState(""); // 👈 Comma separated input
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !company || !location || !description) {
      setError("Please fill all required fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await addDoc(collection(db, "jobs"), {
        title,
        company,
        location,
        description,
        salary,
        type,
        logoUrl,
        skills: skills.split(",").map((s) => s.trim()).filter((s) => s), // 👈 Store as array
        postedAt: new Date().toISOString(),
      });

      // Reset form
      setTitle("");
      setCompany("");
      setLocation("");
      setDescription("");
      setSalary("");
      setType("Full-time");
      setLogoUrl("");
      setSkills("");

      alert("✅ Job posted successfully!");
    } catch (err) {
      console.error("Error posting job:", err);
      setError("Failed to post job. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#1A237E] via-[#009688] to-[#009688]">
      <ScrollAnimation direction="left" delay={0.1}>
        <div className="bg-white/95 backdrop-blur-lg p-12 rounded-3xl shadow-2xl w-full max-w-xl flex flex-col gap-8 border border-[#FF1493]/30 animate-fade-in">
          <h2 className="text-4xl font-extrabold text-[#0A0A0A] mb-2 text-left">
            Post a Job
          </h2>
          <p className="text-[#0A0A0A] text-left text-lg">
            Fill out the details to post a{" "}
            <span className="font-semibold text-[#FF1493]">new job in the portal</span>.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
            {/* Job Title */}
            <div>
              <label className="block font-semibold mb-1" htmlFor="title">Job Title *</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-5 py-3 border rounded-xl"
                placeholder="e.g. Frontend Developer"
                required
              />
            </div>

            {/* Company */}
            <div>
              <label className="block font-semibold mb-1" htmlFor="company">Company *</label>
              <input
                id="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-5 py-3 border rounded-xl"
                placeholder="Company name"
                required
              />
            </div>

            {/* Logo URL */}
            <div>
              <label className="block font-semibold mb-1" htmlFor="logoUrl">Company Logo URL</label>
              <input
                id="logoUrl"
                type="url"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                className="w-full px-5 py-3 border rounded-xl"
                placeholder="https://example.com/logo.png"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block font-semibold mb-1" htmlFor="location">Location *</label>
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-5 py-3 border rounded-xl"
                placeholder="City, Country"
                required
              />
            </div>

            {/* Salary */}
            <div>
              <label className="block font-semibold mb-1" htmlFor="salary">Salary</label>
              <input
                id="salary"
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="w-full px-5 py-3 border rounded-xl"
                placeholder="₹8,00,000 - ₹12,00,000 per year"
              />
            </div>

            {/* Type */}
            <div>
              <label className="block font-semibold mb-1" htmlFor="type">Job Type *</label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-5 py-3 border rounded-xl"
                required
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Contract</option>
                <option>Remote</option>
              </select>
            </div>

            {/* Skills */}
            <div>
              <label className="block font-semibold mb-1" htmlFor="skills">Skills (comma separated)</label>
              <input
                id="skills"
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full px-5 py-3 border rounded-xl"
                placeholder="React, JavaScript, CSS, Git"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block font-semibold mb-1" htmlFor="description">Job Description *</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
                className="w-full px-5 py-3 border rounded-xl"
                placeholder="Write the job responsibilities, requirements, and perks..."
                required
              />
            </div>

            {error && <div className="text-red-600 text-sm">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 bg-gradient-to-r from-[#FF1493] to-[#B57EDC] text-white font-bold text-lg rounded-xl"
            >
              {loading ? "Posting Job..." : "Post Job"}
            </button>
          </form>
        </div>
      </ScrollAnimation>
    </div>
  );
};

export default PostJob;
