"use client";

import { useState } from "react";
import "./support.css";

const Support = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showFAQs, setShowFAQs] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const sendQueryEmail = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8001/send-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to_email: "sehatapp.owner@gmail.com",
          msg: `
            New Support Query:
            Name: ${formData.name}
            Email: ${formData.email}
            Message: ${formData.message}
          `,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to send email");
      }

      setStatus("✅ Your query has been submitted successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(`❌ Error: ${err.message}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic email validation
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus("❌ Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setStatus("");

    await sendQueryEmail();

    setSubmitting(false);
  };

  const faqs = [
    {
      question: "How long does it take to receive a reply?",
      answer: "Usually within 24–48 hours during business days.",
    },
    {
      question: "Can I edit my query after submission?",
      answer: "Please contact support again with your reference number for any modifications.",
    },
    {
      question: "What information should I include in my message?",
      answer:
        "Please provide as much detail as possible including error messages, steps to reproduce issues, and your device/browser information.",
    },
    {
      question: "Is there a phone number I can call?",
      answer: "Currently we only provide email support, but we aim to respond quickly to all inquiries.",
    },
    {
      question: "How do I track my support request?",
      answer: "You'll receive a confirmation email with a reference number that you can use to track your request.",
    },
  ];

  return (
    <div className="support-container">
      <div className="support-header">
        <div className="header-icon">🎧</div>
        <h2>Support & Help Center</h2>
        <p className="header-subtitle">We're here to help you with any questions or issues</p>
      </div>

      <div className="support-content">
        <div className="support-form-container">
          <form className="support-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3>Contact Support</h3>
              <p>Send us a message and we'll get back to you soon</p>
            </div>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Describe your issue or question in detail..."
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="loading-spinner"></span>
                  Submitting...
                </>
              ) : (
                <>
                  <span>📤</span>
                  Submit Query
                </>
              )}
            </button>

            {status && (
              <div
                className={`support-status ${
                  status.startsWith("✅") ? "success" : "error"
                }`}
              >
                {status}
              </div>
            )}
          </form>
        </div>

        <div className="faq-container">
          <div className="faq-toggle">
            <button
              className="faq-toggle-btn"
              onClick={() => setShowFAQs(!showFAQs)}
            >
              <span className="faq-icon">{showFAQs ? "📖" : "❓"}</span>
              {showFAQs ? "Hide FAQs" : "View Frequently Asked Questions"}
              <span className={`toggle-arrow ${showFAQs ? "open" : ""}`}>▼</span>
            </button>
          </div>

          {showFAQs && (
            <div className="faq-section">
              <div className="faq-header">
                <h3>Frequently Asked Questions</h3>
                <p>Find quick answers to common questions</p>
              </div>
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <div className="faq-question">
                    <span className="q-icon">Q:</span>
                    <strong>{faq.question}</strong>
                  </div>
                  <div className="faq-answer">
                    <span className="a-icon">A:</span>
                    {faq.answer}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Support;
