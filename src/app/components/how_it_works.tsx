import { Badge } from "@/components/ui/badge"
import { Upload, MessageSquare, Zap } from "lucide-react"
import { ShiningText } from "./shining_text"

export function HowItWorks() {
  return (
    <section className="-mt-20 md:-mt-13 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <Badge variant="secondary" className="mb-6 bg-gray-100 text-gray-700 border border-gray-200 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
            <ShiningText text={"Simple Process"} />
          </Badge>
          <h2 className="font-display font-cursive italic font-bold text-3xl lg:text-4xl text-gray-900 mb-4">How It Works</h2>
          <p className="text-sm lg:text-[1.05rem] text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transform your PDF experience in three simple steps
          </p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block -mt-3">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-300 transform -translate-y-1/2 z-0"></div>

            {/* Steps */}
            <div className="relative z-10 grid grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="group">
                <div className="bg-white backdrop-blur-sm border border-gray-200/50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="text-center">
                    {/* Icon Container */}
                    <div className="relative inline-block mb-8">
                      <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Upload className="w-10 h-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-7 h-7 bg-white border-3 border-violet-500 rounded-full flex items-center justify-center text-lg font-bold text-violet-600 shadow-lg">
                        1
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">Upload Your PDF</h3>
                    <p className="text-gray-600 leading-relaxed text-[1rem]">
                      Simply drag and drop your PDF file or click to browse. We support documents up to 100MB with any
                      layout.
                    </p>

                    {/* Feature Pills */}
                    <div className="flex flex-wrap justify-center gap-2 mt-6">
                      <span className="px-3 py-1 bg-violet-50 text-violet-700 rounded-full text-sm font-medium">
                        100MB Max
                      </span>
                      <span className="px-3 py-1 bg-violet-50 text-violet-700 rounded-full text-sm font-medium">
                        Any Layout
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="group">
                <div className="bg-white backdrop-blur-sm border border-gray-200/50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="text-center">
                    <div className="relative inline-block mb-8">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <MessageSquare className="w-10 h-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-7 h-7 bg-white border-3 border-emerald-500 rounded-full flex items-center justify-center text-lg font-bold text-emerald-600 shadow-lg">
                        2
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">Ask Anything</h3>
                    <p className="text-gray-600 leading-relaxed text-[1rem]">
                      Type your questions in natural language. Ask for summaries, specific details, or any insights.
                    </p>

                    <div className="flex flex-wrap justify-center gap-2 mt-6">
                      <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium">
                        Natural Language
                      </span>
                      <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium">
                        Smart AI
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="group">
                <div className="bg-white backdrop-blur-sm border border-gray-200/50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="text-center">
                    <div className="relative inline-block mb-8">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Zap className="w-10 h-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-7 h-7 bg-white border-3 border-orange-500 rounded-full flex items-center justify-center text-lg font-bold text-orange-600 shadow-lg">
                        3
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">Get Instant Answers</h3>
                    <p className="text-gray-600 leading-relaxed text-[1rem]">
                      Receive accurate, contextual responses with page references and relevant quotes.
                    </p>

                    <div className="flex flex-wrap justify-center gap-2 mt-12">
                      <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm font-medium">
                        Page References
                      </span>
                      <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm font-medium">
                        Instant
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden space-y-2 -mt-10">
          {/* Step 1 */}
          <div className="relative">
            <div className="bg-white/90 backdrop-blur-sm border border-gray-200/50 rounded-2xl p-6 shadow-lg">
              <div className="flex flex-col space-x-2">
                <div className="flex flex-row gap-3 items-center justify-start">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Upload className="w-5 h-5 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-white border-2 border-violet-500 rounded-full flex items-center justify-center text-sm font-bold text-violet-600">
                      1
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-2">Upload Your PDF</h3>
                </div>
                <div className="flex-1 min-w-0 mt-4">
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Simply drag and drop your PDF file or click to browse. We support documents up to 100MB.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-violet-50 text-violet-700 rounded-full text-xs font-medium">
                      100MB Max
                    </span>
                    <span className="px-2 py-1 bg-violet-50 text-violet-700 rounded-full text-xs font-medium">
                      Any Layout
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Connection Line */}
            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-gray-300"></div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative">
            <div className="bg-white/90 -mt-2 backdrop-blur-sm border border-gray-200/50 rounded-2xl p-6 shadow-lg">
              <div className="flex flex-col items-start space-x-4">
                <div className="flex flex-row gap-3 items-center justify-start">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-white border-2 border-emerald-500 rounded-full flex items-center justify-center text-sm font-bold text-emerald-600">
                      2
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-2">Ask Anything</h3>
                </div>
                <div className="flex-1 min-w-0 mt-4">
                  <p className="text-gray-600 text-sm leading-relaxed mb-3 text-wrap">
                    Type questions in natural language. Ask for summaries, specific details, or any insights.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">
                      Natural Language
                    </span>
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">
                      Smart AI
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-gray-300"></div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white/90 backdrop-blur-sm border -mt-2 border-gray-200/50 rounded-2xl p-6 shadow-lg">
            <div className="flex flex-col items-start space-x-4">
              <div className="flex flex-row gap-3 items-center justify-start">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-white border-2 border-orange-500 rounded-full flex items-center justify-center text-sm font-bold text-orange-600">
                    3
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl text-gray-900 mb-2 text-balance">Get Quick Answers</h3>
              </div>
              <div className="flex-1 min-w-0 mt-4">
                <p className="text-gray-600 text-sm leading-relaxed mb-3">
                  Receive accurate, contextual responses with page references and relevant quotes.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-medium">
                    Page References
                  </span>
                  <span className="px-2 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-medium">
                    Instant
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
