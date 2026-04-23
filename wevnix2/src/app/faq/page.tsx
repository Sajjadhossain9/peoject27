"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { faqsData } from "@/lib/constants";

const categories = ["All", "General", "Pricing", "Support", "Technical"];

export default function FAQPage() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const checkLang = () => setLang(document.documentElement.lang as "en" | "bn");
    checkLang();
    const observer = new MutationObserver(checkLang);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  const filtered = activeCategory === "All" ? faqsData : faqsData.filter((f) => f.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-surface-950 dark:via-surface-950 dark:to-primary-950/20">
          <div className="container text-center">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="badge-primary mb-4 inline-block">
              {lang === "bn" ? "প্রশ্নোত্তর" : "FAQ"}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-surface-900 dark:text-white mb-6">
              {lang === "bn" ? "প্রায়শই জিজ্ঞাসিত প্রশ্ন" : "Frequently Asked Questions"}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {lang === "bn" ? "আমাদের সেবা সম্পর্কে সাধারণ প্রশ্নের উত্তর খুঁজুন" : "Find answers to common questions about our services"}
            </motion.p>
          </div>
        </section>

        <section className="py-16 bg-white dark:bg-surface-950">
          <div className="container max-w-3xl">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-primary-600 text-white shadow-md shadow-primary-500/20"
                      : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-700"
                  }`}
                >
                  {cat === "All" ? (lang === "bn" ? "সব" : "All") : cat}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filtered.map((faq, i) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                    className="w-full text-left card flex items-center justify-between gap-4"
                  >
                    <span className="font-medium text-surface-900 dark:text-white">
                      {lang === "bn" ? faq.questionBn : faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-surface-400 shrink-0 transition-transform duration-200 ${openFaq === faq.id ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === faq.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-4 text-sm text-surface-600 dark:text-surface-400 leading-relaxed"
                    >
                      {lang === "bn" ? faq.answerBn : faq.answer}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-surface-50 dark:bg-surface-900/50">
          <div className="container text-center">
            <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-4">
              {lang === "bn" ? "আরও প্রশ্ন আছে?" : "Still Have Questions?"}
            </h3>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              {lang === "bn" ? "আমাদের টিম আপনাকে সাহায্য করতে প্রস্তুত।" : "Our team is ready to help you."}
            </p>
            <a href="https://wa.me/8801791453443" target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle className="w-5 h-5" />
              {lang === "bn" ? "হোয়াটসঅ্যাপে মেসেজ করুন" : "Message Us on WhatsApp"}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
