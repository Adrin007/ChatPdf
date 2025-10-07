import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"
import { ShiningText } from "./shining_text"

export function PricingSection() {
  return (
    <section id="pricing" className="px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6 bg-gray-100 text-gray-700 border border-gray-200 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
            <ShiningText text={"Flexible Plans"} />
          </Badge>
          <h2 className="font-display font-cursive italic font-bold text-3xl lg:text-4xl text-gray-900 mb-4">Plans Made Simple, Value Unlocked</h2>
          <p className="text-gray-600 text-sm lg:text-[1.05rem]">Choose the plan that fits your needs</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Free Plan */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="font-recursive font-semibold text-xl text-gray-900 mb-2">Starter</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">$0</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-gray-500 text-sm">Perfect for trying out ChatPDF</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">3 PDFs per month</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">50 messages per day</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">10MB file size limit</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Basic AI responses</span>
                </li>
              </ul>
              <Button
                variant="outline"
                className="w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              >
                Get Started Free
              </Button>
            </CardContent>
          </Card>

          {/* Pro Plan - Highlighted */}
          <Card className="border-2 border-violet-500 shadow-lg relative bg-white">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-violet-600 text-white mt-1">Most Popular</Badge>
            </div>
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="font-recursive font-semibold text-xl text-gray-900 mb-2">Growth</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">$19</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-gray-500 text-sm">For professionals and power users</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Unlimited PDFs</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Unlimited messages</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">50MB file size limit</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Advanced AI responses</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Export conversations</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Priority support</span>
                </li>
              </ul>
              <Button className="w-full bg-violet-600 hover:bg-violet-700">Start Pro Trial</Button>
            </CardContent>
          </Card>

          {/* Enterprise Plan */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="font-recursive font-semibold text-xl text-gray-900 mb-2">Scale</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">$99</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-gray-500 text-sm">For teams and organizations</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Everything in Pro</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Team collaboration</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">100MB file size limit</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Custom integrations</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Dedicated support</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">SSO & advanced security</span>
                </li>
              </ul>
              <Button
                variant="outline"
                className="w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              >
                Contact Sales
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
