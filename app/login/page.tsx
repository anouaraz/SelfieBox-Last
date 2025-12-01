"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Shield, PenTool, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"admin" | "writer" | "technicien">("admin")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, role }),
      })

      const data = await response.json()

      if (response.ok) {
        if (data.user.role === "admin") {
          router.push("/admin")
        } else if (data.user.role === "writer") {
          router.push("/writer")
        } else if (data.user.role === "technicien") {
          router.push("/technician")
        }
      } else {
        setError(data.message || "Login failed. Please check your credentials.")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getRoleStyles = () => {
    if (role === "admin") {
      return {
        gradient: "from-pink-600/20 to-purple-800/20",
        border: "border-pink-500/20",
        shadow: "shadow-pink-900/10",
        titleGradient: "from-white to-pink-400",
        textColor: "text-pink-300",
        inputBorder: "border-pink-500/30 focus:border-pink-400",
        buttonGradient: "from-pink-500 to-pink-700 hover:from-pink-600 hover:to-pink-800",
        iconBg: "bg-pink-500/20",
        iconColor: "text-pink-400",
      }
    } else if (role === "writer") {
      return {
        gradient: "from-blue-600/20 to-purple-800/20",
        border: "border-blue-500/20",
        shadow: "shadow-blue-900/10",
        titleGradient: "from-white to-blue-400",
        textColor: "text-blue-300",
        inputBorder: "border-blue-500/30 focus:border-blue-500",
        buttonGradient: "from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800",
        iconBg: "bg-blue-500/20",
        iconColor: "text-blue-400",
      }
    } else {
      // technicien
      return {
        gradient: "from-green-600/20 to-lime-800/20",
        border: "border-green-500/20",
        shadow: "shadow-green-900/10",
        titleGradient: "from-white to-green-400",
        textColor: "text-green-300",
        inputBorder: "border-green-500/30 focus:border-green-500",
        buttonGradient: "from-green-500 to-green-700 hover:from-green-600 hover:to-green-800",
        iconBg: "bg-green-500/20",
        iconColor: "text-green-400",
      }
    }
  }

  const styles = getRoleStyles()

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className={`absolute inset-0 bg-gradient-to-r ${styles.gradient} blur-3xl pointer-events-none`} />

      <Card
        className={`w-full max-w-md border ${styles.border} bg-black/40 backdrop-blur-sm shadow-xl ${styles.shadow}`}
      >
        <CardHeader className="space-y-1">
          <div className="flex justify-center mb-4">
            <div className={`p-3 ${styles.iconBg} rounded-full`}>
              {role === "admin" ? (
                <Shield className={`w-8 h-8 ${styles.iconColor}`} />
              ) : role === "writer" ? (
                <PenTool className={`w-8 h-8 ${styles.iconColor}`} />
              ) : (
                <Wrench className={`w-8 h-8 ${styles.iconColor}`} />
              )}
            </div>
          </div>
          <CardTitle
            className={`text-2xl font-bold bg-gradient-to-r ${styles.titleGradient} bg-clip-text text-transparent text-center`}
          >
            {role === "admin" ? "Admin Login" : role === "writer" ? "Writer Login" : "Technician Login"}
          </CardTitle>
          <CardDescription className={`${styles.textColor} text-center`}>
            {role === "admin"
              ? "Access the admin dashboard to manage everything"
              : role === "writer"
                ? "Access your writing dashboard to create content"
                : "Access your technician dashboard to manage assigned commandes"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4 bg-red-950/50 border-red-500/50 text-red-200">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div className="space-y-2">
              <Label htmlFor="role" className={styles.textColor}>
                Login as
              </Label>
              <Select value={role} onValueChange={(value: "admin" | "writer" | "technicien") => setRole(value)}>
                <SelectTrigger className={`bg-black/50 ${styles.inputBorder} text-white`}>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700 text-white [&>*]:text-white">
                  <SelectItem
                    value="admin"
                    className="!text-white hover:!text-white focus:!text-white data-[highlighted]:!text-white data-[state=checked]:!text-white hover:bg-pink-500/20 focus:bg-pink-500/20 data-[highlighted]:bg-pink-500/20 data-[state=checked]:bg-pink-500/30"
                  >
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-pink-400" />
                      <span className="!text-white">Administrator</span>
                    </div>
                  </SelectItem>
                  <SelectItem
                    value="writer"
                    className="!text-white hover:!text-white focus:!text-white data-[highlighted]:!text-white data-[state=checked]:!text-white hover:bg-blue-500/20 focus:bg-blue-500/20 data-[highlighted]:bg-blue-500/20 data-[state=checked]:bg-blue-500/30"
                  >
                    <div className="flex items-center gap-2">
                      <PenTool className="w-4 h-4 text-blue-400" />
                      <span className="!text-white">Writer</span>
                    </div>
                  </SelectItem>
                  <SelectItem
                    value="technicien"
                    className="!text-white hover:!text-white focus:!text-white data-[highlighted]:!text-white data-[state=checked]:!text-white hover:bg-green-500/20 focus:bg-green-500/20 data-[highlighted]:bg-green-500/20 data-[state=checked]:bg-green-500/30"
                  >
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-green-400" />
                      <span className="!text-white">Technicien</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className={styles.textColor}>
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  role === "admin"
                    ? "admin@example.com"
                    : role === "writer"
                      ? "writer@example.com"
                      : "technicien@example.com"
                }
                required
                className={`bg-black/50 ${styles.inputBorder} text-white`}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className={styles.textColor}>
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className={`bg-black/50 ${styles.inputBorder} text-white pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 ${styles.textColor} hover:opacity-80`}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className={`w-full bg-gradient-to-r ${styles.buttonGradient} transition-all duration-300`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin h-5 w-5 border-2 border-white border-opacity-20 border-t-white rounded-full mr-2" />
                  Logging in...
                </div>
              ) : (
                `Login as ${role === "admin" ? "Administrator" : role === "writer" ? "Writer" : "Technicien"}`
              )}
            </Button>
          </form>

          {/* Role Switch Helper */}
          <div className="mt-6 pt-4 border-t border-gray-700">
            <p className="text-xs text-gray-400 text-center">
              {role === "admin"
                ? "Need to write content or manage commandes? Switch roles above."
                : role === "writer"
                  ? "Need admin access or manage commandes? Switch roles above."
                  : "Need admin or writing access? Switch roles above."}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
