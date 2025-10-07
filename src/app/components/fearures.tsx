import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Brain, Download, Shield, Zap, HardDrive, CheckCircle, User, Bot } from "lucide-react"
import { ShiningText } from "./shining_text"
import { Badge } from "@/components/ui/badge"

export function FeaturesSection() {
  return (
    <section id="features" className="py-15 px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <Badge variant="secondary" className="mb-6 bg-gray-100 text-gray-700 border border-gray-200 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
            <ShiningText text={"Powerful Features"} />
          </Badge>
          <h2 className="font-display font-cursive italic font-bold text-3xl lg:text-4xl text-gray-900 mb-4">
            Everything you need to unlock your documents
          </h2>
          <p className="text-sm lg:text-[1.05rem] text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to make document interaction effortless
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Chat with PDF - Large tile */}
          <Card className="md:col-span-2 lg:col-span-2 border shadow-sm bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-display font-semibold text-lg text-gray-900">Chat with PDF</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Have natural conversations with your documents. Ask questions and get contextual answers instantly.
              </p>
              <div className="flex flex-col md:flex-row items-start justify-start gap-2 space-x-4 text-xs text-gray-500">
                <div className="flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1 md:-mt-[3px] text-blue-500" />
                  Context-aware answers
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1 md:-mt-[3px] text-blue-500" />
                  Supports multi-page documents
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Persistent Memory */}
          <Card className="border shadow-sm bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
            <CardContent className="p-6">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="font-display font-semibold text-lg text-gray-900 mb-2">Persistent Memory</h3>
              <p className="text-gray-600 text-sm">AI remembers your conversation context for follow-up questions</p>
            </CardContent>
          </Card>

          {/* Export Chat History */}
          <Card className="border shadow-sm bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-6">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Download className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-display font-semibold text-lg text-gray-900 mb-2">Export Chat History</h3>
              <p className="text-gray-600 text-sm">Save and export your conversations for future reference</p>
            </CardContent>
          </Card>

          {/* Privacy First */}
          <Card className="md:col-span-2 border shadow-sm bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-display font-semibold text-lg text-gray-900">Privacy First</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Your documents are encrypted and never stored permanently. Complete privacy guaranteed.
              </p>
              <div className="flex flex-col md:flex-row items-start justify-start gap-2 space-x-4 text-xs text-gray-500">
                <div className="flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1 md:-mt-[3px] text-green-500" />
                  End-to-end encrypted
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1 md:-mt-[3px] text-green-500" />
                  Zero data retention
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fast and Accurate */}
          <Card className="border shadow-sm bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <CardContent className="p-6">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="font-display font-semibold text-lg text-gray-900 mb-2">Fast and Accurate</h3>
              <p className="text-gray-600 text-sm">Lightning-fast responses with high accuracy and page references</p>
            </CardContent>
          </Card>

          {/* Upload Large Files */}
          <Card className="border shadow-sm bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200">
            <CardContent className="p-6">
              <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center mb-4">
                <HardDrive className="w-5 h-5 text-rose-600" />
              </div>
              <h3 className="font-display font-semibold text-lg text-gray-900 mb-2">Upload Large Files</h3>
              <p className="text-gray-600 text-sm">Support for PDFs up to 100MB with complex layouts and images</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
