import { NextResponse } from "next/server"
import { updateSessionActivity } from "@/lib/auth"

export async function POST() {
  try {
    const session = await updateSessionActivity()

    if (!session) {
      return NextResponse.json({ message: "No active session" }, { status: 401 })
    }

    return NextResponse.json({ message: "Session refreshed" })
  } catch (error) {
    console.error("Session refresh error:", error)
    return NextResponse.json({ message: "Failed to refresh session" }, { status: 500 })
  }
}
