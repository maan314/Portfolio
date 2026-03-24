"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const FORMSPREE_ID = "xyknlydr";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Failed to send message:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }
  };

  return (
    <section className="pb-12">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-8 md:mb-12"
      >
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-2">
          LET'S WORK
        </h2>
        <div className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-grey opacity-20">
          TOGETHER
        </div>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        onSubmit={handleSubmit}
        className="max-w-2xl space-y-4 md:space-y-6"
      >
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-xs md:text-sm text-grey mb-2 uppercase tracking-wider">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 md:px-6 py-3 md:py-4 text-white placeholder:text-grey focus:outline-none focus:border-orange transition-colors text-sm md:text-base"
            placeholder="Your name"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-xs md:text-sm text-grey mb-2 uppercase tracking-wider">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 md:px-6 py-3 md:py-4 text-white placeholder:text-grey focus:outline-none focus:border-orange transition-colors text-sm md:text-base"
            placeholder="your@email.com"
            required
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-xs md:text-sm text-grey mb-2 uppercase tracking-wider">
            Message
          </label>
          <textarea
            id="message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={6}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 md:px-6 py-3 md:py-4 text-white placeholder:text-grey focus:outline-none focus:border-orange transition-colors resize-none text-sm md:text-base"
            placeholder="Tell me about your project..."
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-orange hover:bg-orange/90 text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-xl transition-colors uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>

        {/* Status Message */}
        {submitStatus === "success" && (
          <p className="text-green text-center">Message sent successfully!</p>
        )}
        {submitStatus === "error" && (
          <p className="text-red text-center">Failed to send message. Please try again.</p>
        )}
      </motion.form>
    </section>
  );
}
