"use client"

import type React from "react"
import { FcGoogle } from "react-icons/fc";
import { FaMeta } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { useState } from "react"
import { Eye, EyeOff, Brain } from "lucide-react"
import Link from "next/link"

import { z } from "zod"

// Separate Zod validation schemas
const emailSchema = z
  .string()
  .min(1, "Email is required")
  .email("Please enter a valid email address")
  .refine((email) => email.endsWith("@gmail.com"), {
    message: "Please use a Gmail address"
  })

const passwordSchema = z
  .string()
  .min(1, "Password is required")
  .min(8, "Password must be at least 8 characters long")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character")

type LoginFormData = {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface FormErrors {
  email?: string;
  password?: string;
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    rememberMe: false,
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isPasswordValid, setIsPasswordValid] = useState(false)

  // Validate password dynamically
  const validatePassword = (password: string) => {
    try {
      passwordSchema.parse(password)
      setErrors(prev => ({ ...prev, password: undefined }))
      setIsPasswordValid(true)
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors(prev => ({ ...prev, password: error.issues[0]?.message }))
        setIsPasswordValid(false)
      }
      return false
    }
  }

  // Validate email statically (only on submit)
  const validateEmail = (email: string) => {
    try {
      emailSchema.parse(email)
      setErrors(prev => ({ ...prev, email: undefined }))
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors(prev => ({ ...prev, email: error.issues[0]?.message }))
      }
      return false
    }
  }

  const handleInputChange = (field: keyof LoginFormData, value: string | boolean) => {
    const newFormData = { ...formData, [field]: value }
    setFormData(newFormData)
    
    // Only validate password dynamically
    if (field === "password" && typeof value === "string") {
      validatePassword(value)
    }
    
    // Clear email error if user starts typing (but don't validate until submit)
    if (field === "email" && errors.email) {
      setErrors(prev => ({ ...prev, email: undefined }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate email statically on submit
    const isEmailValid = validateEmail(formData.email)
    
    // Check if both email and password are valid
    if (isEmailValid && isPasswordValid) {
      console.log("Login form submitted:", formData)
      // Add your actual login logic here
    }
  }

  return (
    <div className="h-screen relative bg-white/50 flex overflow-hidden">
      <div className="absolute top-5 left-5 md:top-8 md:left-10 flex items-center space-x-1">
        <Brain className="w-5 h-5 text-violet-500" />
        <h1 className="text-2xl font-normal font-cursive italic text-gray-900">Inkwise</h1>
      </div>
      {/* Left Side - Brand Content */}
      <div className="hidden lg:flex lg:w-1/2 bg-white flex-col justify-center px-15">
        {/* Main Content */}
        <div className="items-center justify-center">
          <h2 className="text-5xl font-bold font-cursive italic text-gray-900 leading-tight">
            Sign In To{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Chat
            </span>
            {" "}With
            <br />
            Your PDFs.
          </h2>

          <div className="text-md text-gray-700 mt-2 font-recursive">
            If you don&apos;t have an account{" "}
            <Link href="/sign-up" className="text-violet-700">
              Sign up here!
            </Link>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white/50">
        <div className="w-full max-w-sm">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center mb-8">
            <h2 className="text-3xl font-bold font-cursive italic text-gray-900 leading-tight text-center">
              Sign In To{" "}
              <span className="font-recursive not-italic text-violet-600">
                Chat
              </span>
              {" "}With
              Your PDFs.
            </h2>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5 md:px-5">
            {/* Email field */}
            <div>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`w-full px-4 py-4 bg-[#F2F2F2] border-0 rounded-2xl text-gray-900 placeholder-gray-400 font-recursive focus:outline-none shadow-inner ${
                  errors.email ? "border-2 border-red-500" : ""
                }`}
                placeholder="Enter Gmail Address"
                required
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1 font-recursive">{errors.email}</p>
              )}
            </div>

            {/* Password field */}
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className={`w-full px-4 py-4 bg-[#F2F2F2] border-0 rounded-2xl text-gray-900 placeholder-gray-400 font-recursive focus:outline-none shadow-inner pr-12 ${
                  errors.password ? "border-2 border-red-500" : ""
                }`}
                placeholder="Enter Password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && (
                <p className="text-red-500 text-sm -mt-4 font-recursive">{errors.password}</p>
            )}

            {/* Forgot password */}
            <div className="text-right">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-700 font-recursive">
                forgot password?
              </a>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={!isPasswordValid || !formData.email.trim()}
              className={`w-full py-3 px-4 font-recursive font-semibold focus:outline-none transition-all duration-200 shadow-lg rounded-l-full rounded-r-full ${
                isPasswordValid && formData.email.trim()
                  ? "bg-violet-600 hover:bg-purple-700 text-white"
                  : "bg-gray-400 text-gray-600 cursor-not-allowed"
              }`}
            >
              Sign In
            </button>

            {/* Social login buttons */}
            <div className="space-y-3 mt-6">
              <button
                type="button"
                className="w-full flex items-center justify-center px-4 py-3 bg-[#F2F2F2] border-0 rounded-2xl hover:bg-gray-50 focus:outline-none transition-all duration-200 font-recursive font-medium text-gray-700 shadow-inner gap-2"
              >
                <FcGoogle className="w-5 h-5" />
                Continue with Google
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className="flex items-center justify-center px-4 py-3 bg-[#F2F2F2] border-0 rounded-2xl hover:bg-gray-50 focus:outline-none transition-all duration-200 font-recursive font-medium text-gray-700 shadow-inner gap-2"
                >
                  <FaMeta className="w-5 h-5 text-blue-700" />
                  Meta
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center px-4 py-3 bg-[#F2F2F2] border-0 rounded-2xl hover:bg-gray-50 focus:outline-none transition-all duration-200 font-recursive font-medium text-gray-700 shadow-inner gap-2"
                >
                  <FaGithub className="w-5 h-5 text-black" />
                  Github
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
