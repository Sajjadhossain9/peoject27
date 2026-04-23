"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle, Clock, ArrowRight, Send, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const checkLang = () => setLang(document.documentElement.lang as "en" | "bn");
    checkLang();
    const observer = new MutationObserver(checkLang);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setError(lang === "bn" ? "বার্তা পাঠাতে ব্যর্থ হয়েছে। আবার চেষ্টা করুন।" : "Failed to send message. Please try again.");
      }
    } catch {
      setError(lang === "bn" ? "নেটওয়ার্ক ত্রুটি। আবার চেষ্টা করুন।" : "Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-8">
            <CheckCircle2 className="w-16 h-16 text-success-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-4">
              {lang === "bn" ? "বার্তা সফলভাবে পাঠানো হয়েছে!" : "Message Sent Successfully!"}
            </h1>
            <p className="text-surface-600 dark:text-surface-400 mb-8 max-w-md mx-auto">
              {lang === "bn" ? "আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। সাধারণত ২৪ ঘণ্টার মধ্যে উত্তর দেওয়া হয়।" : "We'll get back to you soon. We typically respond within 24 hours."}
            </p>
            <button onClick={() => setIsSubmitted(false)} className="btn-primary">
              {lang === "bn" ? "আরেকটি বার্তা পাঠান" : "Send Another Message"}
            </button>
          </motion.div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-surface-950 dark:via-surface-950 dark:to-primary-950/20">
          <div className="container text-center">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="badge-primary mb-4 inline-block">
              {lang === "bn" ? "যোগাযোগ করুন" : "Contact Us"}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-surface-900 dark:text-white mb-6">
              {lang === "bn" ? "আমাদের সাথে যোগাযোগ করুন" : "Get in Touch"}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {lang === "bn" ? "আমরা আপনার প্রজেক্ট সম্পর্কে শুনতে চাই। আমাদের একটি বার্তা পাঠান এবং আমরা ২৪ ঘণ্টার মধ্যে উত্তর দেব।" : "We'd love to hear about your project. Send us a message and we'll respond within 24 hours."}
            </motion.p>
          </div>
        </section>

        <section className="py-16 bg-white dark:bg-surface-950">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        {lang === "bn" ? "আপনার নাম" : "Your Name"} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="input"
                        placeholder={lang === "bn" ? "আপনার নাম লিখুন" : "Enter your name"}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        {lang === "bn" ? "ইমেইল ঠিকানা" : "Email Address"} *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input"
                        placeholder={lang === "bn" ? "ইমেইল লিখুন" : "Enter your email"}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        {lang === "bn" ? "ফোন নম্বর" : "Phone Number"}
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="input"
                        placeholder={lang === "bn" ? "ফোন নম্বর লিখুন" : "Enter phone number"}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        {lang === "bn" ? "বিষয়" : "Subject"} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="input"
                        placeholder={lang === "bn" ? "বিষয় লিখুন" : "Enter subject"}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                      {lang === "bn" ? "আপনার বার্তা" : "Your Message"} *
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="input resize-none"
                      placeholder={lang === "bn" ? "আপনার বার্তা লিখুন..." : "Write your message..."}
                    />
                  </div>
                  {error && <p className="text-sm text-red-500">{error}</p>}
                  <button type="submit" disabled={isSubmitting} className="btn-primary w-full md:w-auto">
                    {isSubmitting ? (
                      lang === "bn" ? "পাঠানো হচ্ছে..." : "Sending..."
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        {lang === "bn" ? "বার্তা পাঠান" : "Send Message"}
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="space-y-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-white mb-1">{lang === "bn" ? "অফিস" : "Office"}</h4>
                      <p className="text-sm text-surface-600 dark:text-surface-400">Dhaka, Bangladesh</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-white mb-1">{lang === "bn" ? "ফোন" : "Phone"}</h4>
                      <div className="space-y-1">
                        <a href="tel:+8801791453443" className="block text-sm text-primary-600 dark:text-primary-400 hover:underline">01791453443</a>
                        <a href="tel:+8801761007535" className="block text-sm text-primary-600 dark:text-primary-400 hover:underline">01761007535</a>
                      </div>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-white mb-1">{lang === "bn" ? "ইমেইল" : "Email"}</h4>
                      <a href="mailto:contact@wevnix.com" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">contact@wevnix.com</a>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-white mb-1">{lang === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</h4>
                      <a href="https://wa.me/8801791453443" target="_blank" rel="noopener noreferrer" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">01791453443</a>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-white mb-1">{lang === "bn" ? "কার্যসময়" : "Working Hours"}</h4>
                      <p className="text-sm text-surface-600 dark:text-surface-400">Sat - Thu: 9:00 AM - 7:00 PM</p>
                      <p className="text-sm text-success-600 dark:text-success-400 font-medium">{lang === "bn" ? "২৪/৭ সাপোর্ট পাওয়া যায়" : "24/7 Support Available"}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
