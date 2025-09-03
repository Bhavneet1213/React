'use client';

import React, { useState } from "react";
import axios from "axios";

const ContactReviewForm = ({ type }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    subject: type === "contact" ? "" : undefined,
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = { ...formData, type };
      await axios.post("/api/contact-review", payload);
      setStatus({ success: true, message: "Form submitted successfully!" });
      setFormData({
        name: "",
        email: "",
        message: "",
        subject: type === "contact" ? "" : undefined,
      });
    } catch (err) {
      setStatus({ success: false, message: "Something went wrong." });
    }
  };

  return (
    <div className="container my-4">
      <h2 className="mb-3 text-capitalize">
        {type === "contact" ? "Contact Us" : "Leave a Review"}
      </h2>
      <form onSubmit={handleSubmit} className="p-3 border rounded">
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {type === "contact" && (
          <div className="mb-3">
            <label className="form-label">Subject</label>
            <input
              type="text"
              className="form-control"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>
        )}

        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            className="form-control"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>

        {status && (
          <div
            className={`mt-3 alert ${
              status.success ? "alert-success" : "alert-danger"
            }`}
          >
            {status.message}
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactReviewForm;