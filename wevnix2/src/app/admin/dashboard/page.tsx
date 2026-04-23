"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard, DollarSign, Layers, Briefcase, MessageSquare,
  Settings, LogOut, Menu, X, TrendingUp, Users, Eye,
  ChevronRight, Bot, FileText, Globe, Star,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "services", label: "Services", icon: Layers },
  { id: "pricing", label: "Pricing", icon: DollarSign },
  { id: "projects", label: "Projects", icon: Briefcase },
  { id: "testimonials", label: "Testimonials", icon: Star },
  { id: "faqs", label: "FAQs", icon: FileText },
  { id: "leads", label: "Leads & Messages", icon: MessageSquare },
  { id: "chatbot", label: "Chatbot", icon: Bot },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({ totalLeads: 0, totalMessages: 0, totalProjects: 0, totalServices: 27 });
  const router = useRouter();

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated) router.replace("/admin/login");
      });
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.replace("/admin/login");
  };

  const Icon = navItems.find((n) => n.id === activeTab)?.icon || LayoutDashboard;

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Mobile sidebar toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 bg-white dark:bg-surface-800 rounded-lg shadow-md">
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-surface-900 border-r border-surface-100 dark:border-surface-800 transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
              <span className="text-white font-bold text-lg">W</span>
            </div>
            <span className="text-lg font-bold text-surface-900 dark:text-white">Wevnix Admin</span>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400"
                    : "text-surface-600 dark:text-surface-400 hover:bg-surface-50 dark:hover:bg-surface-800"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-surface-100 dark:border-surface-800">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="lg:ml-64 p-6 lg:p-8 pt-16 lg:pt-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400 mb-2">
            <span>Admin</span> <ChevronRight className="w-3 h-3" /> <span className="text-surface-900 dark:text-white font-medium">{navItems.find((n) => n.id === activeTab)?.label}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold text-surface-900 dark:text-white">
            {navItems.find((n) => n.id === activeTab)?.label}
          </h1>
        </div>

        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Leads", value: stats.totalLeads, icon: TrendingUp, color: "text-primary-600" },
                { label: "Messages", value: stats.totalMessages, icon: MessageSquare, color: "text-accent-600" },
                { label: "Projects", value: stats.totalProjects, icon: Briefcase, color: "text-success-600" },
                { label: "Services", value: stats.totalServices, icon: Layers, color: "text-warning-500" },
              ].map((stat) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    <Eye className="w-4 h-4 text-surface-400" />
                  </div>
                  <p className="text-3xl font-bold text-surface-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-surface-500 dark:text-surface-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Add Service", icon: Layers, tab: "services" },
                  { label: "Update Pricing", icon: DollarSign, tab: "pricing" },
                  { label: "Manage FAQs", icon: FileText, tab: "faqs" },
                  { label: "Chatbot Settings", icon: Bot, tab: "chatbot" },
                ].map((action) => (
                  <button
                    key={action.label}
                    onClick={() => setActiveTab(action.tab)}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl bg-surface-50 dark:bg-surface-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                  >
                    <action.icon className="w-6 h-6 text-surface-600 dark:text-surface-400" />
                    <span className="text-xs font-medium text-surface-700 dark:text-surface-300">{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "pricing" && <PricingManager />}
        {activeTab === "faqs" && <FAQManager />}
        {activeTab === "chatbot" && <ChatbotManager />}
        {activeTab === "leads" && <LeadsManager />}
        {(activeTab === "services" || activeTab === "projects" || activeTab === "testimonials" || activeTab === "settings") && (
          <div className="card">
            <p className="text-surface-600 dark:text-surface-400">Management interface for {activeTab} - ready for full CRUD implementation.</p>
          </div>
        )}
      </main>
    </div>
  );
}

function PricingManager() {
  const [plans, setPlans] = useState([
    { id: 1, name: "Starter", price: "15000", features: "5 Page Responsive Website\nMobile Optimized Design\nContact Form Integration" },
    { id: 2, name: "Business", price: "45000", features: "Up to 15 Pages\nCustom UI/UX Design\nCMS Integration" },
    { id: 3, name: "Enterprise", price: "120000", features: "Unlimited Pages\nCustom Web Application\nDatabase & API Development" },
  ]);

  return (
    <div className="space-y-6">
      {plans.map((plan) => (
        <div key={plan.id} className="card">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-1 block">Plan Name</label>
              <input className="input" value={plan.name} onChange={(e) => setPlans(plans.map((p) => p.id === plan.id ? { ...p, name: e.target.value } : p))} />
            </div>
            <div>
              <label className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-1 block">Price (BDT)</label>
              <input className="input" type="number" value={plan.price} onChange={(e) => setPlans(plans.map((p) => p.id === plan.id ? { ...p, price: e.target.value } : p))} />
            </div>
            <div>
              <label className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-1 block">Features (one per line)</label>
              <textarea className="input" rows={4} value={plan.features} onChange={(e) => setPlans(plans.map((p) => p.id === plan.id ? { ...p, features: e.target.value } : p))} />
            </div>
          </div>
        </div>
      ))}
      <button className="btn-primary">Save All Changes</button>
    </div>
  );
}

function FAQManager() {
  const [faqs] = useState([
    { id: 1, q: "How long does it take?", a: "2-16 weeks depending on scope." },
    { id: 2, q: "Do you provide support?", a: "Yes, 24/7 post-launch support." },
  ]);
  return (
    <div className="space-y-4">
      {faqs.map((faq) => (
        <div key={faq.id} className="card">
          <p className="font-medium text-surface-900 dark:text-white">{faq.q}</p>
          <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">{faq.a}</p>
        </div>
      ))}
      <button className="btn-primary">Add New FAQ</button>
    </div>
  );
}

function ChatbotManager() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="card space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-surface-900 dark:text-white">AI Chatbot</h3>
          <p className="text-sm text-surface-500">Enable/disable the chatbot widget</p>
        </div>
        <button onClick={() => setEnabled(!enabled)} className={`w-12 h-7 rounded-full transition-colors ${enabled ? "bg-primary-600" : "bg-surface-300"}`}>
          <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform mt-1 ${enabled ? "translate-x-6" : "translate-x-1"}`} />
        </button>
      </div>
      <div>
        <label className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-1 block">Greeting Message</label>
        <input className="input" defaultValue="Hello! How can I help you today?" />
      </div>
      <button className="btn-primary">Save Settings</button>
    </div>
  );
}

function LeadsManager() {
  const [leads] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", phone: "01791453443", service: "Web Development", date: "2024-01-15" },
  ]);
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-surface-100 dark:border-surface-700">
            <th className="text-left py-3 px-4 font-semibold text-surface-700 dark:text-surface-300">Name</th>
            <th className="text-left py-3 px-4 font-semibold text-surface-700 dark:text-surface-300">Email</th>
            <th className="text-left py-3 px-4 font-semibold text-surface-700 dark:text-surface-300">Phone</th>
            <th className="text-left py-3 px-4 font-semibold text-surface-700 dark:text-surface-300">Service</th>
            <th className="text-left py-3 px-4 font-semibold text-surface-700 dark:text-surface-300">Date</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b border-surface-50 dark:border-surface-800">
              <td className="py-3 px-4">{lead.name}</td>
              <td className="py-3 px-4 text-primary-600">{lead.email}</td>
              <td className="py-3 px-4">{lead.phone}</td>
              <td className="py-3 px-4"><span className="badge-primary">{lead.service}</span></td>
              <td className="py-3 px-4 text-surface-500">{lead.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {leads.length === 0 && <p className="text-center py-8 text-surface-500">No leads yet.</p>}
    </div>
  );
}
