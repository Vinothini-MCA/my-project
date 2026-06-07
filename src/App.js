import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  // 1. Manage state for showing form vs showing portfolio preview
  const [submitted, setSubmitted] = useState(false);
  
  // 2. Manage form field states cleanly in a single object
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    education: '',
    phone: '',
    aboutMe: '',
    interests: '',
    proj1Title: '',
    proj1Desc: '',
    proj2Title: '',
    proj2Desc: '',
    linkedin: '',
    codechef: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reconstruct the array formats your Mongoose Schema expects
    const payload = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone || "Not Provided",
      aboutMe: formData.aboutMe || "Welcome to my portfolio website.",
      interests: formData.interests ? formData.interests.split(',').map(i => i.trim()) : [],
      experience: [
        { title: formData.education, company: "University Institution", duration: "Active" },
        { title: formData.proj1Title || "Project 1", company: "Project Description", duration: formData.proj1Desc || "" },
        { title: formData.proj2Title || "Project 2", company: "Project Description", duration: formData.proj2Desc || "" }
      ],
      skills: [formData.linkedin || "#", formData.codechef || "#"]
    };

    try {
      // Connects directly to your running local Node.js server
      const response = await axios.post('http://localhost:5000/api/resume', payload);
      if (response.status === 200 || response.status === 201) {
        console.log("Saved successfully to MongoDB!");
      }
    } catch (error) {
      console.error("Backend connection skipped, loading UI components locally:", error);
    }

    // Switch screen view
    setSubmitted(true);
  };

  return (
    <div className="app-wrapper">
      {/* CONDITIONAL RENDERING: If not submitted, show Form. Else, show Portfolio */}
      {!submitted ? (
        <div className="form-container">
          <h2>Create Your Portfolio</h2>
          <form onSubmit={handleSubmit}>
            <label>Full Name *</label>
            <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} placeholder="e.g., Sachin" />

            <label>Email Address *</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="e.g., sachin@example.com" />

            <label>Education/Course *</label>
            <input type="text" name="education" required value={formData.education} onChange={handleChange} placeholder="e.g., MCA Student" />

            <label>Phone Number</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="e.g., 9876543210" />

            <label>About Me / Summary</label>
            <textarea name="aboutMe" rows="4" value={formData.aboutMe} onChange={handleChange} placeholder="I am pursuing Master of Computer Applications..." />

            <label>My Interests (Comma separated)</label>
            <input type="text" name="interests" value={formData.interests} onChange={handleChange} placeholder="Coding, Story Reading, Drawing" />

            <h3>Projects</h3>
            <div className="project-input-group">
              <input type="text" name="proj1Title" value={formData.proj1Title} onChange={handleChange} placeholder="Project 1 Title (e.g., Amazon Clone)" />
              <input type="text" name="proj1Desc" value={formData.proj1Desc} onChange={handleChange} placeholder="Project 1 Description..." />
            </div>

            <div className="project-input-group">
              <input type="text" name="proj2Title" value={formData.proj2Title} onChange={handleChange} placeholder="Project 2 Title (e.g., WhatsApp Clone)" />
              <input type="text" name="proj2Desc" value={formData.proj2Desc} onChange={handleChange} placeholder="Project 2 Description..." />
            </div>

            <h3>Social Media Links</h3>
            <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="LinkedIn URL" />
            <input type="url" name="codechef" value={formData.codechef} onChange={handleChange} placeholder="CodeChef URL" />

            <button type="submit" className="submit-btn">Generate Portfolio</button>
          </form>
        </div>
      ) : (
        /* THE VISUAL PORTFOLIO COMPONENT PREVIEW */
        <div className="portfolio-view">
          <header className="portfolio-header">
            <h1>{formData.fullName}</h1>
            <p className="subtitle">{formData.education}</p>
          </header>
          
          <section className="about-section">
            <h2>About Me</h2>
            <p>{formData.aboutMe || "Welcome to my portfolio website."}</p>
          </section>

          <div className="split-row">
            <div className="interests-box">
              <h3>My Interests</h3>
              <ul>
                {formData.interests.split(',').map((interest, idx) => (
                  <li key={idx}>{interest.trim()}</li>
                ))}
              </ul>
            </div>

            <div className="projects-box">
              <h3>My Projects</h3>
              <ol>
                {formData.proj1Title && (
                  <li><strong>{formData.proj1Title}</strong><br />{formData.proj1Desc}</li>
                )}
                {formData.proj2Title && (
                  <li><strong>{formData.proj2Title}</strong><br />{formData.proj2Desc}</li>
                )}
              </ol>
            </div>
          </div>
          <div className="download-btn-container">
            <button onClick={() => window.print()} className="download-btn">
                📥 Download Portfolio as PDF
            </button>
            </div>
            <br/>

          <footer className="portfolio-footer">
            <p>Social Media:{" "}
              <a href={formData.linkedin || "#"} target="_blank" rel="noreferrer">LinkedIn</a>,{" "}
              <a href={formData.codechef || "#"} target="_blank" rel="noreferrer">CodeChef</a>
            </p>
            <p>© {formData.fullName}</p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;