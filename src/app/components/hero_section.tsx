import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play } from "lucide-react"
import { SparklesText } from "./sparkle"
import { ShiningText } from "./shining_text"

export function HeroSection() {
  return (
    <section className="relative pt-26 pb-20 px-6 lg:px-8 overflow-hidden">

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center z-10">
        <Badge variant="secondary" className="mb-6 bg-gray-100 text-gray-700 border border-gray-200 shadow-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
          <ShiningText text={"AI-Powered PDF Assistant"} />
        </Badge>

        <h1 className="font-display font-normal text-6xl lg:text-7xl text-gray-900 mb-6 leading-tight tracking-tight font-cursive italic text-pretty">
          Talk to Your Pdfs,
          {/* <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Instantly.
          </span> */}
          <span>
            <SparklesText text="Instantly." />
          </span>
        </h1>

        <p className="text-sm lg:text-[1.05rem] text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto text-wrap font-semibold md:font-normal">
          Upload any PDF and have conversations with an AI that understands your documents. Get instant answers,
          summaries, and insights.
        </p>

        <div className="hidden md:grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 border border-green-200/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
              <div className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                10K+
              </div>
            </div>
            <div className="text-sm text-gray-600 font-medium">PDFs processed</div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 border border-blue-200/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                99.9<span className="font-serif font-semibold">%</span>
              </div>
            </div>
            <div className="text-sm text-gray-600 font-medium">Accuracy rate</div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 via-white to-violet-50 border border-purple-200/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full"></div>
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                5K+
              </div>
            </div>
            <div className="text-sm text-gray-600 font-medium">Trusted users</div>
          </div>
        </div>

        {/* Mobile: Compact Horizontal Pills */}
        <div className="md:hidden mb-12 -mt-3">
          <div className="flex flex-wrap justify-center gap-3 px-4">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200/50 rounded-full px-4 py-3 shadow-sm">
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
                <span className="text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  10K+
                </span>
                <span className="text-xs text-gray-600 font-medium">processed</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 border border-purple-200/50 rounded-full px-4 py-3 shadow-sm">
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full"></div>
                <span className="text-sm font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  5K+
                </span>
                <span className="text-xs text-gray-600 font-medium">users</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/50 rounded-full px-4 py-3 shadow-sm">
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  99.9<span className="font-serif font-semibold">%</span>
                </span>
                <span className="text-xs text-gray-600 font-medium">accurate</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 -mt-3 md:mt-0">
          <Button
            size="lg"
            className="bg-violet-600 hover:bg-purple-700 text-white px-8 md:px-12 py-7 md:py-6 text-[1.05rem] hover:shadow-2xl transition-all duration-300 transform hover:scale-105 shadow-none rounded-l-full rounded-r-full"
          >
            Get Started
            <ArrowRight className="w-10 h-10" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-6 text-[1.05rem] border-gray-300 bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 transition-all duration-300 shadow-none rounded-l-full rounded-r-full"
          >
            <Play className="mr-2 w-5 h-5" />
            Watch Demo
          </Button>
        </div>
      </div>
    </section>
  )
}
