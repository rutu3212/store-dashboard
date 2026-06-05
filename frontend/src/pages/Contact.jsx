import { useState } from "react";
import "./Contact.css";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully ✅");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-container">

      {/* ================= HEADER ================= */}
      <div className="contact-header">
        <h1>📞 Contact Us</h1>
        <p>We are here to help you. Send us your query anytime.</p>
      </div>

      {/* ================= FORM ================= */}
      <div className="card form-card">

        <h2>📩 Send Message</h2>

        <form onSubmit={handleSubmit}>

          <input
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <input
            placeholder="Your Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            placeholder="Subject"
            value={form.subject}
            onChange={(e) =>
              setForm({ ...form, subject: e.target.value })
            }
            required
          />

          <textarea
            placeholder="Your Message"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            required
          />

          <button type="submit">Send Message</button>

        </form>

      </div>

      {/* ================= FOOTER ================= */}
      <footer className="contact-footer">

        <div className="footer-card">
          <h3>🏢 About System</h3>
          <p>
            Store Rating System helps manage users, stores and ratings efficiently.
          </p>
        </div>

        <div className="footer-card">
          <h3>⏰ Working Hours</h3>
          <p>Mon - Fri: 9 AM - 6 PM</p>
          <p>Sat: 10 AM - 2 PM</p>
          <p>Sun: Closed</p>
        </div>

        <div className="footer-card">
          <h3>💬 Quick Help</h3>
          <p>• How to login?</p>
          <p>• How to submit rating?</p>
          <p>• How to reset password?</p>
        </div>

      </footer>

    </div>
  );
}