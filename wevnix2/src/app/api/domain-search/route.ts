import { NextRequest, NextResponse } from "next/server";

const BD_EXTENSIONS = [".bd", ".com.bd", ".edu.bd", ".org.bd", ".net.bd"];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { domain } = body;

    if (!domain) {
      return NextResponse.json(
        { error: "Domain name is required" },
        { status: 400 }
      );
    }

    const cleanDomain = domain.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
    if (cleanDomain.length < 2) {
      return NextResponse.json(
        { error: "Invalid domain name" },
        { status: 400 }
      );
    }

    // TODO: Replace with real WHOIS/Registrar API call
    // Simulating domain availability check
    // In production, integrate with a registrar API like:
    // - GoDaddy API, Namecheap API, or a WHOIS lookup service
    const results = BD_EXTENSIONS.map((ext) => {
      const fullDomain = cleanDomain + ext;
      // Simulated check - replace with actual API call
      const isAvailable = simulateAvailabilityCheck(fullDomain);
      return {
        domain: fullDomain,
        available: isAvailable,
        price: getPriceForExtension(ext),
      };
    });

    return NextResponse.json({ results }, { status: 200 });
  } catch (error) {
    console.error("Domain search error:", error);
    return NextResponse.json(
      { error: "Failed to search domain" },
      { status: 500 }
    );
  }
}

function simulateAvailabilityCheck(domain: string): boolean {
  const unavailablePatterns = ["google", "facebook", "amazon", "microsoft", "apple"];
  return !unavailablePatterns.some((pattern) => domain.includes(pattern));
}

function getPriceForExtension(ext: string): number {
  const prices: Record<string, number> = {
    ".bd": 5000,
    ".com.bd": 3000,
    ".edu.bd": 2000,
    ".org.bd": 2500,
    ".net.bd": 3000,
  };
  return prices[ext] || 5000;
}
