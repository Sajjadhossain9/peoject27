import { NextRequest, NextResponse } from "next/server";

const defaultReplies: Record<string, string> = {
  "pricing": "Our pricing starts from ৳15,000 for basic websites. For detailed pricing, please visit our Pricing page or contact us on WhatsApp at 01791453443.",
  "services": "We offer web development, app development, AI automation, digital marketing, and more. Visit our Services page for details or tell me what you need!",
  "contact": "You can reach us at 01791453443 or 01761007535. WhatsApp: 01791453443. Email: contact@wevnix.com. We're based in Dhaka, Bangladesh.",
  "support": "We provide 24/7 support for all our clients. Our standard packages include free post-launch support, and we also offer monthly maintenance plans.",
  "timeline": "Basic websites take 2-4 weeks, business websites 4-8 weeks, and complex applications 8-16 weeks. We provide detailed timelines during planning.",
  "payment": "We accept bKash, Nagad, Rocket, bank transfers, and international payments via PayPal/Wise. We typically work with 50% upfront, 50% on delivery.",
  "default": "Thank you for your interest in Wevnix! How can I help you today? You can ask about our services, pricing, timeline, or contact information.",
};

export async function POST(request: NextRequest) {
  try {
    const { message, lang = "en" } = await request.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const lowerMessage = message.toLowerCase();
    let reply = defaultReplies["default"];

    if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("mullya") || lowerMessage.includes("টাক")) {
      reply = defaultReplies["pricing"];
    } else if (lowerMessage.includes("service") || lowerMessage.includes("seba") || lowerMessage.includes("কাজ")) {
      reply = defaultReplies["services"];
    } else if (lowerMessage.includes("contact") || lowerMessage.includes("yogajog") || lowerMessage.includes("যোগাযোগ")) {
      reply = defaultReplies["contact"];
    } else if (lowerMessage.includes("support") || lowerMessage.includes("shorpo") || lowerMessage.includes("সাপোর্ট")) {
      reply = defaultReplies["support"];
    } else if (lowerMessage.includes("time") || lowerMessage.includes("somoy") || lowerMessage.includes("সময়") || lowerMessage.includes("long")) {
      reply = defaultReplies["timeline"];
    } else if (lowerMessage.includes("pay") || lowerMessage.includes("payment") || lowerMessage.includes("bkash") || lowerMessage.includes("পেমেন্ট")) {
      reply = defaultReplies["payment"];
    } else if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("হ্যালো") || lowerMessage.includes("স্বাগতম")) {
      reply = lang === "bn" ? "স্বাগতম! Wevnix-এ আপনাকে স্বাগতম। আমি আপনাকে কিভাবে সাহায্য করতে পারি?" : "Hello! Welcome to Wevnix. How can I help you today?";
    }

    return NextResponse.json({ reply }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 });
  }
}
