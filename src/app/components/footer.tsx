import { Brain } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-5">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
          {/* Row 1: Brand + Copyright (mobile: combined, md+: separate) */}
          <div className="flex flex-row items-center">
            <Brain className="w-6 h-6 text-violet-600 mr-1" />
            <span className="font-display font-cursive italic font-normal text-2xl text-gray-900">Inkwise</span>
            <span className="text-gray-500 text-sm md:hidden mt-1 ml-5">&copy; {new Date().getFullYear()} Inkwise</span>
          </div>

          {/* Row 2: Links (mobile: below, md+: right) */}
          <div className="flex items-center space-x-8 text-sm">
            <a href="/privacy" className="text-gray-600 hover:text-gray-900 transition-colors">
              Privacy
            </a>
            <a href="/terms" className="text-gray-600 hover:text-gray-900 transition-colors">
              Terms
            </a>
            <a href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
              Contact
            </a>
          </div>

          {/* Copyright (md+ only) */}
          <span className="hidden md:block text-gray-500 text-sm">&copy; {new Date().getFullYear()} Inkwise</span>
        </div>
      </div>
    </footer>
  )
}
