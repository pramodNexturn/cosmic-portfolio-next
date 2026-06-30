"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setError("Web3Forms Access Key is not configured. Please add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to your .env.local file.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Cosmic Portfolio Message from ${formData.name}`
        })
      });

      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
      } else {
        setError(result.message || "Failed to transmit payload. Please try again.");
      }
    } catch (err) {
      setError("A connection error occurred. Please verify your network link and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-card reveal revealed" style={{ padding: 40 }}>
      {!isSuccess ? (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="name">Your Name</label>
              <input
                className="form-input"
                type="text"
                id="name"
                name="name"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                disabled={isSubmitting}
                suppressHydrationWarning
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Secure Email</label>
              <input
                className="form-input"
                type="email"
                id="email"
                name="email"
                required
                placeholder="john@example.com"
                value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                disabled={isSubmitting}
                suppressHydrationWarning
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="message">Transmission Payload (Message)</label>
            <textarea
              className="form-input"
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Hello Pramod, let's collaborate on..."
              value={formData.message}
              onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
              disabled={isSubmitting}
              suppressHydrationWarning
            />
          </div>
          {error && (
            <div style={{ color: "#ff5f56", fontSize: "0.8rem", marginTop: 8, marginBottom: 8, fontFamily: "var(--font-mono)" }}>
              [TRANSMISSION ERROR] {error}
            </div>
          )}
          
          <button className="glass-button primary-button form-submit-btn" type="submit" disabled={isSubmitting} suppressHydrationWarning>
            {isSubmitting ? (
              <>
                Transmitting data...
                <svg className="animate-spin" style={{ width: 14, height: 14, marginLeft: 8 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25"></circle>
                  <path d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
              </>
            ) : (
              <>
                Transmit Message
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="terminal-success-msg" style={{ display: "block" }}>
          <div style={{ color: "var(--accent-cyan)", fontWeight: "bold", marginBottom: 8 }}>
            [TRANSMISSION SUCCESSFUL]
          </div>
          <div>&gt; Initiating secure secure-socket connection... Done.</div>
          <div>&gt; Delivering payload...</div>
          <div style={{ margin: "8px 0", paddingLeft: 12, borderLeft: "2px solid var(--accent-cyan)", color: "var(--text-secondary)" }}>
            Name: {formData.name}<br />
            Email: {formData.email}<br />
            Payload: &quot;{formData.message.substring(0, 40)}{formData.message.length > 40 ? "..." : ""}&quot;
          </div>
          <div>&gt; Message successfully routed to Pramod's personal terminal.</div>
          <div style={{ color: "var(--accent-purple)", marginTop: 12, fontWeight: "bold" }}>
            ✦ Twin-Agent reply will be dispatched to your inbox shortly.
          </div>
        </div>
      )}
    </div>
  );
}
