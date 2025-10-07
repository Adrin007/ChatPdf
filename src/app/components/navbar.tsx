'use client'
import { Button } from "@/components/ui/button"
import { Brain } from "lucide-react"
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation'

export function Navbar() {
  const router = useRouter();
  return (
    <>
      {/* Desktop: Dynamic Island Style */}
      <div className="hidden md:block fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
        <nav className="bg-white/50 backdrop-blur-sm rounded-full px-6 py-3 shadow-2xl border border-gray-200 ring-1 ring-gray-100">
          <div className="flex items-center space-x-8">
            {/* Logo Section */}
            <div className="flex items-center space-x-1">
              <Brain className="w-5 h-5 text-violet-600" />
              <div className="font-cursive italic font-normal text-lg text-gray-900">Inkwise</div>
            </div>

            {/* Navigation */}
            <div className="flex items-center space-x-6">
              <a
                href="#features"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-200"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-200"
              >
                Pricing
              </a>
              <a
                onClick={() => router.push('/login')}
                className="cursor-pointer text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-200"
              >
                Login
              </a>
              <Button
                size="sm"
                className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 hover:scale-105 shadow-lg"
                onClick={() => router.push('/sign-up')}
              >
                <div className="flex flex-row items-center justify-center gap-1">
                  <h1>Sign Up</h1>
                  <ArrowRight className="w-5 h-5"/>
                </div>
              </Button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile: Simple Navbar with 2 Buttons */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white/50 backdrop-blur-lg border-b border-gray-200">
        <nav className="px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <div className="flex items-center space-x-1">
              <Brain className="w-5 h-5 text-violet-600" />
              <div className="font-cursive italic font-normal text-2xl text-gray-900">Inkwise</div>
            </div>

            {/* Mobile Buttons */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="bg-transparent border-0 text-gray-700 hover:bg-gray-50 hover:text-gray-900 px-2 py-2 text-sm shadow-none"
                onClick={() => router.push('/login')}
              >
                Login
              </Button>
              <Button
                size="sm"
                className="bg-transparent text-gray-700 hover:bg-gray-50 hover:text-gray-900 px-2 py-2 text-sm font-medium rounded-lg transition-all duration-200 shadow-none"
                onClick={() => router.push('/sign-up')}
              >
                <div className="flex flex-row items-center justify-center gap-1 text-violet-600">
                  <h1>Sign Up</h1>
                  <ArrowRight className="w-5 h-5"/>
                </div>
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
