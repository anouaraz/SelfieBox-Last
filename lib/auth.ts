import { cookies } from "next/headers"

export async function getSession() {
  const cookieStore = await cookies()
  const authCookie = cookieStore.get("auth_session")

  if (!authCookie?.value) {
    return null
  }

  try {
    const session = JSON.parse(authCookie.value)

    // Check if session has expired (1 hour = 3600000 ms)
    const now = Date.now()
    const sessionAge = now - (session.createdAt || 0)
    const lastActivity = session.lastActivity || session.createdAt || 0
    const inactivityTime = now - lastActivity

    // Auto-logout after 1 hour of inactivity
    if (inactivityTime > 3600000) {
      return null
    }

    return session
  } catch (error) {
    console.error("Failed to parse auth session:", error)
    return null
  }
}

export async function isAuthenticated() {
  const session = await getSession()
  return session?.isLoggedIn === true
}

export async function updateSessionActivity() {
  const session = await getSession()
  if (!session) return null

  const updatedSession = {
    ...session,
    lastActivity: Date.now(),
  }

  const cookieStore = await cookies()
  cookieStore.set({
    name: "auth_session",
    value: JSON.stringify(updatedSession),
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 3600, // 1 hour in seconds
    sameSite: "lax",
  })

  return updatedSession
}
