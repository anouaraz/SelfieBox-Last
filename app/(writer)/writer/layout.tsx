"use client"

import type React from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import { Sora } from "next/font/google"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, FileText, LogOut, User, PenTool, BookOpen, Edit3 } from "lucide-react"

import "./globals.css"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/Admin/ui/sidebar"
import { Button } from "@/components/ui/button"

const font = Sora({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
})

export default function WriterLayoutClient({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<{ id: string; name: string; email: string; role: string } | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  // Refs for throttling
  const lastRefreshTime = useRef<number>(0)
  const refreshTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Fetch user session from server
  const fetchUserSession = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/session")
      if (response.ok) {
        const data = await response.json()
        if (data.user && data.user.role === "writer") {
          setUser(data.user)
        } else {
          setUser(null)
          router.push("/login")
        }
      } else {
        setUser(null)
        if (response.status === 401) {
          router.push("/login")
        }
      }
    } catch (error) {
      console.error("Failed to fetch user session:", error)
      setUser(null)
    }
  }, [router])

  // Throttled refresh session activity
  const refreshSession = useCallback(async () => {
    const now = Date.now()

    if (now - lastRefreshTime.current < 5 * 60 * 1000) {
      return
    }

    try {
      lastRefreshTime.current = now
      const response = await fetch("/api/auth/refresh", {
        method: "POST",
      })
      if (!response.ok && response.status === 401) {
        setUser(null)
        router.push("/login")
      }
    } catch (error) {
      console.error("Failed to refresh session:", error)
    }
  }, [router])

  // Debounced activity handler
  const handleActivity = useCallback(() => {
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current)
    }

    refreshTimeoutRef.current = setTimeout(() => {
      refreshSession()
    }, 2000)
  }, [refreshSession])

  // Track user activity with minimal events
  useEffect(() => {
    const events = ["click", "keydown", "scroll"]

    events.forEach((event) => {
      document.addEventListener(event, handleActivity, { passive: true })
    })

    const refreshInterval = setInterval(
      () => {
        refreshSession()
      },
      15 * 60 * 1000,
    )

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity)
      })
      clearInterval(refreshInterval)

      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current)
      }
    }
  }, [handleActivity, refreshSession])

  useEffect(() => {
    setIsMounted(true)
    fetchUserSession()
  }, [fetchUserSession])

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      setUser(null)
      window.location.href = "/login"
    } catch (error) {
      console.error("Logout error:", error)
      setUser(null)
      window.location.href = "/login"
    }
  }

  if (!isMounted) {
    return null
  }

  return (
    <html lang="en">
      <body className={`${font.className} h-screen bg-black text-white antialiased overflow-hidden`}>
        <SidebarProvider>
          <div className="flex h-full overflow-hidden w-full">
            <Sidebar className="border-r border-blue-500/20 bg-black/95" collapsible="icon">
              <SidebarHeader className="p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-blue-700">
                    <PenTool className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent group-data-[collapsible=icon]:hidden">
                    Writer Hub
                  </span>
                </div>
              </SidebarHeader>

              <SidebarContent>
                {user && (
                  <div className="px-4 py-2 mb-4">
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-blue-500/10 group-data-[collapsible=icon]:justify-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/20 text-blue-300">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                        <span className="text-sm font-medium text-white">{user.name}</span>
                        <span className="text-xs text-blue-300/70">Writer</span>
                      </div>
                    </div>
                  </div>
                )}

                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/writer"}
                      tooltip="Dashboard"
                      className="hover:bg-blue-500/20 hover:text-white data-[active=true]:bg-blue-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/writer">
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith("/writer/posts")}
                      tooltip="My Posts"
                      className="hover:bg-blue-500/20 hover:text-white data-[active=true]:bg-blue-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/writer/posts">
                        <FileText className="h-4 w-4" />
                        <span>My Posts</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/writer/posts/create"}
                      tooltip="Write New Post"
                      className="hover:bg-blue-500/20 hover:text-white data-[active=true]:bg-blue-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/writer/posts/create">
                        <Edit3 className="h-4 w-4" />
                        <span>Write New Post</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/writer/drafts"}
                      tooltip="Drafts"
                      className="hover:bg-blue-500/20 hover:text-white data-[active=true]:bg-blue-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/writer/drafts">
                        <BookOpen className="h-4 w-4" />
                        <span>Drafts</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarContent>

              <SidebarFooter className="p-4">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-blue-300 hover:text-white hover:bg-blue-500/20 group-data-[collapsible=icon]:justify-center"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0" />
                  <span className="group-data-[collapsible=icon]:hidden">Logout</span>
                </Button>
              </SidebarFooter>
            </Sidebar>

            <div className="flex flex-col flex-1 h-screen overflow-hidden w-full">
              <header className="h-16 border-b border-blue-500/20 backdrop-blur-sm sticky top-0 z-10 flex items-center px-4 shrink-0">
                <SidebarTrigger className="mr-4 text-blue-300 hover:text-blue-400" />
                <div className="flex-1">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                    Writer Dashboard
                  </h1>
                </div>
                {user && <div className="text-sm text-blue-300/70">Welcome, {user.name}</div>}
              </header>

              <main className="flex-1 overflow-y-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/95 to-black"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent"></div>
                <div className="relative z-10 h-full w-full">{children}</div>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </body>
    </html>
  )
}
