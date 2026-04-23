"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pricingPlans, pricingAddons } from "@/lib/constants";

export default function PricingPage() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [isAnnual, setIsAnnual] = useState(false);

  useEffect(() => {
    const checkLang = () => setLang(document.documentElement.lang as "en" | "bn");
    checkLang();
    const observer = new MutationObserver(checkLang);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-surface-950 dark:via-surface-950 dark:to-primary-950/20">
          <div className="container text-center">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="badge-primary mb-4 inline-block">
              {lang === "bn" ? "স্বচ্ছ মূল্য" : "Transparent Pricing"}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-surface-900 dark:text-white mb-6">
              {lang === "bn" ? "সহজ, স্বচ্ছ মূল্য" : "Simple, Transparent Pricing"}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {lang === "bn" ? "কোনো বিস্ময় ছাড়া স্পষ্ট মূল্য। আপনার জন্য কাজ করে এমন প্ল্যান বেছে নিন।" : "Clear pricing with no surprises. Choose the plan that works for you."}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6">
              <p className="text-sm text-success-600 dark:text-success-400 font-medium">{lang === "bn" ? "কোনো লুকানো চার্জ নেই — সবসময় স্বচ্ছ মূল্য" : "No Hidden Charges — Transparent Pricing Always"}</p>
            </motion.div>
          </div>
        </section>

        <section className="py-16 bg-white dark:bg-surface-950">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {pricingPlans.map((plan, i) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`card relative ${plan.isPopular ? "border-primary-500 shadow-xl shadow-primary-500/10 ring-2 ring-primary-500/20 scale-105" : ""}`}
                >
                  {plan.isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-600 text-white text-xs font-semibold">
                      {lang === "bn" ? "সবচেয়ে জনপ্রিয়" : "Most Popular"}
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2">
                    {lang === "bn" ? plan.nameBn : plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-black text-surface-900 dark:text-white">৳{plan.priceBdt.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-surface-600 dark:text-surface-400 mb-6">
                    {lang === "bn" ? plan.descriptionBn : plan.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-sm text-surface-700 dark:text-surface-300">
                        <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={`w-full text-center ${plan.isPopular ? "btn-primary" : "btn-secondary"}`}>
                    {lang === "bn" ? "শুরু করুন" : "Get Started"}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-surface-50 dark:bg-surface-900/50">
          <div className="container max-w-3xl">
            <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-8 text-center">
              {lang === "bn" ? "অতিরিক্ত সেবা" : "Additional Services"}
            </h2>
            <div className="space-y-4">
              {pricingAddons.map((addon, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center justify-between p-4 bg-white dark:bg-surface-800 rounded-xl border border-surface-100 dark:border-surface-700"
                >
                  <span className="text-surface-700 dark:text-surface-300 font-medium">{addon.name}</span>
                  <span className="text-primary-600 dark:text-primary-400 font-bold">
                    {addon.priceBdt === 0 ? "Free" : `৳${addon.priceBdt.toLocaleString()}`}
                    <span className="text-xs text-surface-400 font-normal">{addon.period}</span>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white dark:bg-surface-950">
          <div className="container text-center">
            <div className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl border border-primary-100 dark:border-primary-800">
              <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-3">
                {lang === "bn" ? "পেমেন্ট পদ্ধতি" : "Payment Methods"}
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
                {["bKash", "Nagad", "Rocket", "Bank Transfer"].map((method) => (
                  <span key={method} className="px-4 py-2 bg-white dark:bg-surface-800 rounded-lg text-sm font-semibold text-surface-700 dark:text-surface-300 shadow-sm">
                    {method}
                  </span>
                ))}
              </div>
              <p className="text-sm text-surface-500 dark:text-surface-400 mb-6">
                {lang === "bn" ? "আমরা সাধারণত ৫০% অগ্রিম এবং ৫০% ডেলিভারিতে মডেলে কাজ করি।" : "We typically work with a 50% upfront and 50% on delivery model."}
              </p>
              <a href="https://wa.me/8801791453443" target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="w-5 h-5" />
                {lang === "bn" ? "হোয়াটসঅ্যাপে আলোচনা করুন" : "Discuss on WhatsApp"}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
