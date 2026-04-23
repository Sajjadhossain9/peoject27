import { NextRequest, NextResponse } from "next/server";
import { createToken, verifyToken, verifyPassword, ADMIN_DEFAULTS } from "@/lib/auth";
import { db } from "@/db";
import { adminAccounts } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
    }

    // Check default admin
    if (username === ADMIN_DEFAULTS.username && password === ADMIN_DEFAULTS.password) {
      const token = await createToken(1, "admin");
      const response = NextResponse.json(
        { success: true, message: "Login successful" },
        { status: 200 }
      );
      response.cookies.set("admin_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
        path: "/",
      });
      return response;
    }

    // Check DB admin
    const admins = await db.select().from(adminAccounts).where(eq(adminAccounts.username, username)).limit(1);
    const admin = admins[0];

    if (!admin) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const valid = await verifyPassword(password, admin.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = await createToken(admin.id, admin.role);
    const response = NextResponse.json(
      { success: true, message: "Login successful" },
      { status: 200 }
    );
    response.cookies.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("admin_token")?.value;
    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }
    const payload = await verifyToken(token);
    return NextResponse.json({ authenticated: !!payload, role: payload?.role }, { status: 200 });
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true }, { status: 200 });
  response.cookies.set("admin_token", "", { maxAge: 0, path: "/" });
  return response;
}
