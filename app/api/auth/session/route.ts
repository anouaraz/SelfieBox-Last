import { NextResponse } from "next/server"
import { getSession, updateSessionActivity } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ user: null }, { status: 401 })
    }

    // Update last activity timestamp
    const updatedSession = await updateSessionActivity()

    return NextResponse.json({
      user: {
        id: updatedSession?.id,
        name: updatedSession?.name,
        email: updatedSession?.email,
      },
    })
  } catch (error) {
    console.error("Session error:", error)
    return NextResponse.json({ user: null }, { status: 500 })
  }
}
