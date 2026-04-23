"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Building2, BookOpen, ClipboardCheck, FileText, Store, Briefcase, Rocket, LayoutDashboard, CalendarDays } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { solutionsData } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  GraduationCap, Building2, BookOpen, ClipboardCheck, FileText,
  Store, Briefcase, Rocket, LayoutDashboard, CalendarDays,
};

export default function SolutionsPage() {
  const [lang, setLang] = useState<"en" | "bn">("en");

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
              {lang === "bn" ? "ইন্ডাস্ট্রি সলিউশন" : "Industry Solutions"}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-surface-900 dark:text-white mb-6">
              {lang === "bn" ? "আপনার ইন্ডাস্ট্রির জন্য তৈরি সলিউশন" : "Ready-Made Solutions for Your Industry"}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {lang === "bn" ? "আমাদের প্রি-বিল্ট সলিউশনগুলো দ্রুত ডিপ্লয়মেন্ট এবং কাস্টমাইজেশনের জন্য ডিজাইন করা হয়েছে।" : "Our pre-built solutions are designed for rapid deployment and customization to your needs."}
            </motion.p>
          </div>
        </section>

        <section className="py-16 bg-white dark:bg-surface-950">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutionsData.map((solution, i) => {
                const Icon = iconMap[solution.icon] || LayoutDashboard;
                return (
                  <motion.div
                    key={solution.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="card group border-l-4 border-l-primary-500 hover:border-l-primary-600"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2">
                          {lang === "bn" ? solution.titleBn : solution.title}
                        </h3>
                        <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed mb-4">
                          {lang === "bn" ? solution.descriptionBn : solution.description}
                        </p>
                        <span className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                          {lang === "bn" ? "বিস্তারিত জানুন" : "Learn More"} <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 bg-surface-50 dark:bg-surface-900/50">
          <div className="container text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-surface-900 dark:text-white mb-4">
              {lang === "bn" ? "আপনার ব্যবসার জন্য কাস্টম সলিউশন প্রয়োজন?" : "Need a Custom Solution for Your Business?"}
            </h2>
            <p className="text-surface-600 dark:text-surface-400 mb-8 max-w-2xl mx-auto">
              {lang === "bn" ? "আমাদের টিম আপনার নির্দিষ্ট প্রয়োজন অনুযায়ী কাস্টম সলিউশন তৈরি করতে পারে।" : "Our team can build a custom solution tailored to your specific needs."}
            </p>
            <a href="/contact" className="btn-primary">
              {lang === "bn" ? "আলোচনা শুরু করুন" : "Start a Conversation"} <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
