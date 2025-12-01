import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password, role } = await request.json()

    // Validate input
    if (!email || !password || !role) {
      return NextResponse.json({ message: "Email, password, and role are required" }, { status: 400 })
    }

    // Validate role - Added 'technicien'
    if (!["admin", "writer", "technicien"].includes(role)) {
      return NextResponse.json({ message: "Invalid role specified" }, { status: 400 })
    }

    // Call the PHP API to verify credentials
    const apiUrl = "http://localhost/devproject/nexjsphpmysql/api/"
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      return NextResponse.json({ message: "Failed to connect to authentication service" }, { status: 500 })
    }

    const users = await response.json()

    // Find user with matching email, password, and role
    const user = users.find((user: any) => user.email === email && user.password === password && user.role === role)

    if (!user) {
      return NextResponse.json(
        {
          message: `Invalid credentials or you don't have ${role} access`,
        },
        { status: 401 },
      )
    }

    // Create a session with timestamps for activity tracking
    const now = Date.now()
    const userSession = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isLoggedIn: true,
      createdAt: now,
      lastActivity: now,
    }

    const cookieStore = await cookies()
    cookieStore.set({
      name: "auth_session",
      value: JSON.stringify(userSession),
      httpOnly: true,
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 3600, // 1 hour in seconds
      sameSite: "lax",
    })

    return NextResponse.json(
      {
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 })
  }
}
