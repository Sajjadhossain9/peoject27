"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight, Code2, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projectsData } from "@/lib/constants";

export default function ProjectsPage() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [activeCategory, setActiveCategory] = useState("all");
  const categories = ["all", ...Array.from(new Set(projectsData.map((p) => p.category)))];

  useEffect(() => {
    const checkLang = () => setLang(document.documentElement.lang as "en" | "bn");
    checkLang();
    const observer = new MutationObserver(checkLang);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  const filtered = activeCategory === "all" ? projectsData : projectsData.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-surface-950 dark:via-surface-950 dark:to-primary-950/20">
          <div className="container text-center">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="badge-primary mb-4 inline-block">
              {lang === "bn" ? "আমাদের প্রজেক্ট" : "Our Projects"}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-surface-900 dark:text-white mb-6">
              {lang === "bn" ? "আমাদের কাজের নমুনা" : "Our Work Portfolio"}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {lang === "bn" ? "বাস্তব ব্যবসার জন্য বাস্তব ফলাফল — আমাদের সাফল্যের গল্পগুলো দেখুন" : "Real results for real businesses — explore our success stories"}
            </motion.p>
          </div>
        </section>

        <section className="py-12 bg-white dark:bg-surface-950">
          <div className="container">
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
                  {cat === "all" ? (lang === "bn" ? "সব" : "All") : cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card"
                >
                  <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden group">
                    <Globe className="w-16 h-16 text-primary-400 dark:text-primary-600" />
                    <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/90 transition-all duration-300 flex items-center justify-center">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-white font-medium"
                      >
                        <ExternalLink className="w-5 h-5" />
                        {lang === "bn" ? "লাইভ দেখুন" : "Visit Website"}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="badge-primary">{project.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2">
                    {lang === "bn" ? project.titleBn : project.title}
                  </h3>
                  <p className="text-sm text-surface-600 dark:text-surface-400 mb-4">
                    {lang === "bn" ? project.descriptionBn : project.description}
                  </p>

                  <div className="space-y-3 mb-4">
                    <div>
                      <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide">
                        {lang === "bn" ? "চ্যালেঞ্জ" : "Challenge"}
                      </span>
                      <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">{lang === "bn" ? project.challenge : project.challenge}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-success-600 uppercase tracking-wide">
                        {lang === "bn" ? "সমাধান" : "Solution"}
                      </span>
                      <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">{lang === "bn" ? project.solution : project.solution}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-accent-600 uppercase tracking-wide">
                        {lang === "bn" ? "ফলাফল" : "Result"}
                      </span>
                      <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">{lang === "bn" ? project.result : project.result}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="text-xs px-2 py-1 rounded-md bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                    {lang === "bn" ? "লাইভ দেখুন" : "View Live"} <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
