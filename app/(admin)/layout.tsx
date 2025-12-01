"use client"

import type React from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import { Sora } from "next/font/google"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  FileText,
  LogOut,
  User,
  ShoppingCart,
  CalendarClock,
  PackageCheck,
  Contact2,
} from "lucide-react"

import "../globals.css"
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

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null)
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
        setUser(data.user)
      } else {
        setUser(null)
        // If session is invalid, redirect to login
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

    // Only refresh if it's been more than 5 minutes since last refresh
    if (now - lastRefreshTime.current < 5 * 60 * 1000) {
      return
    }

    try {
      lastRefreshTime.current = now
      const response = await fetch("/api/auth/refresh", {
        method: "POST",
      })
      if (!response.ok && response.status === 401) {
        // Session expired, redirect to login
        setUser(null)
        router.push("/login")
      }
    } catch (error) {
      console.error("Failed to refresh session:", error)
    }
  }, [router])

  // Debounced activity handler
  const handleActivity = useCallback(() => {
    // Clear existing timeout
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current)
    }

    // Set new timeout to refresh after 2 seconds of inactivity
    refreshTimeoutRef.current = setTimeout(() => {
      refreshSession()
    }, 2000)
  }, [refreshSession])

  // Track user activity with minimal events
  useEffect(() => {
    // Only track essential activity events, avoid high-frequency ones like mousemove
    const events = ["click", "keydown", "scroll"]

    // Add event listeners for user activity
    events.forEach((event) => {
      document.addEventListener(event, handleActivity, { passive: true })
    })

    // Set up interval to refresh session every 15 minutes (instead of 30)
    const refreshInterval = setInterval(
      () => {
        refreshSession()
      },
      15 * 60 * 1000,
    )

    return () => {
      // Cleanup event listeners
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity)
      })
      clearInterval(refreshInterval)

      // Clear timeout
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
      // Call the logout API
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      // Clear local state regardless of API response
      setUser(null)

      // Force a hard redirect to login page
      window.location.href = "/login"
    } catch (error) {
      console.error("Logout error:", error)
      // Even if API fails, clear local state and redirect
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
            <Sidebar className="border-r border-pink-500/20 bg-black/95" collapsible="icon">
              <SidebarHeader className="p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-pink-700">
                    <span className="font-bold text-white">SB</span>
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent group-data-[collapsible=icon]:hidden">
                    SelfieBox
                  </span>
                </div>
              </SidebarHeader>

              <SidebarContent>
                {user && (
                  <div className="px-4 py-2 mb-4">
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-pink-500/10 group-data-[collapsible=icon]:justify-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-500/20 text-pink-300">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                        <span className="text-sm font-medium text-white">{user.name}</span>
                        <span className="text-xs text-pink-300/70">Admin</span>
                      </div>
                    </div>
                  </div>
                )}

                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin"}
                      tooltip="Dashboard"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin">
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin/users"}
                      tooltip="Users"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin/users">
                        <Users className="h-4 w-4" />
                        <span>Users</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin/posts"}
                      tooltip="Posts"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin/posts">
                        <FileText className="h-4 w-4" />
                        <span>Posts</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin/location"}
                      tooltip="Location"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin/location">
                        <CalendarClock className="h-4 w-4" />
                        <span>Location</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin/ventes"}
                      tooltip="Ventes"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin/ventes">
                        <ShoppingCart className="h-4 w-4" />
                        <span>Ventes</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin/commande"}
                      tooltip="Commande"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin/commande">
                        <PackageCheck className="h-4 w-4" />
                        <span>Commande</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin/my-account"}
                      tooltip="My Account"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin/my-account">
                        <Contact2 className="h-4 w-4" />
                        <span>My Account</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                </SidebarMenu>
              </SidebarContent>

              <SidebarFooter className="p-4">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-pink-300 hover:text-white hover:bg-pink-500/20 group-data-[collapsible=icon]:justify-center"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0" />
                  <span className="group-data-[collapsible=icon]:hidden">Logout</span>
                </Button>
              </SidebarFooter>
            </Sidebar>

            <div className="flex flex-col flex-1 h-screen overflow-hidden w-full">
              <header className="h-16 border-b border-pink-500/20 backdrop-blur-sm sticky top-0 z-10 flex items-center px-4 shrink-0">
                <SidebarTrigger className="mr-4 text-pink-300 hover:text-pink-400" />
                <div className="flex-1">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent">
                    Admin Dashboard
                  </h1>
                </div>
                {user && <div className="text-sm text-pink-300/70">Welcome, {user.name}</div>}
              </header>

              <main className="flex-1 overflow-y-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/95 to-black"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-900/20 via-transparent to-transparent"></div>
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
