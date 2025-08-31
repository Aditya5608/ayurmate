import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  Heart,
  Brain,
  Activity,
  Users,
  Award,
  Calendar,
  ArrowRight,
  Play,
  Shield,
  Zap,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                AyurMate
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="#home" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Home
              </Link>
              <Link href="#insights" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                AyurMate Insights
              </Link>
              <Link href="#services" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Services
              </Link>
              <Link href="#testimonials" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Testimonials
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                About Us
              </Link>
              <Link href="/consult">
                <Button className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                  Consult Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-blue-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-4 py-2">
                  🌿 Holistic Healthcare Platform
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Your Journey to
                  <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent block">
                    Wellness Begins
                  </span>
                  with AyurMate
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Experience the perfect blend of ancient Ayurvedic wisdom and modern AI technology. Transform your
                  health journey with personalized meditation, intelligent chatbot assistance, and advanced yoga posture
                  detection.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-emerald-200 hover:bg-emerald-50 px-8 py-4 rounded-full bg-transparent"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">1K+</div>
                  <div className="text-sm text-gray-600">Happy Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">98%</div>
                  <div className="text-sm text-gray-600">Satisfaction Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">24/7</div>
                  <div className="text-sm text-gray-600">AI Support</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="AyurMate Healthcare Platform"
                  width={500}
                  height={400}
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-2">Our Services</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Comprehensive Wellness Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our three core services designed to enhance your physical, mental, and spiritual well-being
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Meditation Service */}
            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-emerald-100 hover:from-emerald-100 hover:to-emerald-200">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">Meditation</CardTitle>
                <CardDescription className="text-gray-600">
                  Guided meditation sessions for inner peace and mental clarity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Personalized meditation plans
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Stress reduction techniques
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Mindfulness practices
                  </li>
                </ul>
                <a
  href="https://66dc78f22b43eba00a0846bf--quiet-florentine-476fc4.netlify.app/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-full">
    Explore Meditation
    <ArrowRight className="ml-2 w-4 h-4" />
  </Button>
</a>
              </CardContent>
            </Card>

            {/* Maitri-AI Chatbot Service */}
            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">Maitri-AI Chatbot</CardTitle>
                <CardDescription className="text-gray-600">
                  Intelligent AI assistant for personalized health guidance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                    24/7 health consultations
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                    Ayurvedic recommendations
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                    Symptom analysis
                  </li>
                </ul>
              <a
  href="https://fifa-pearl.vercel.app/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-full">
    Chat with Maitri-AI
    <ArrowRight className="ml-2 w-4 h-4" />
  </Button>
</a>

              </CardContent>
            </Card>

            {/* Yoga with Posture Detection Service */}
            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Activity className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">Yoga with Posture Detection</CardTitle>
                <CardDescription className="text-gray-600">
                  AI-powered yoga sessions with real-time posture correction
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-purple-500 mr-2" />
                    Real-time posture analysis
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-purple-500 mr-2" />
                    Personalized yoga routines
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-purple-500 mr-2" />
                    Progress tracking
                  </li>
                </ul>
                <a
  href="https://react-app-eta-cyan.vercel.app/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white rounded-full">
    Start Yoga Session
    <ArrowRight className="ml-2 w-4 h-4" />
  </Button>
</a>

              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* AyurMate Insights Section */}
      <section id="insights" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-4 py-2">AyurMate Insights</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Latest Health Articles & Insights</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with our expert-curated health articles and wellness tips
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-all duration-300 bg-white">
              <div className="aspect-video bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-t-lg"></div>
              <CardHeader>
                <Badge className="w-fit bg-emerald-100 text-emerald-700">Ayurveda</Badge>
                <CardTitle className="text-xl">The Science Behind Ayurvedic Medicine</CardTitle>
                <CardDescription>
                  Discover how ancient Ayurvedic principles align with modern scientific research
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700 p-0">
                  Read More <ArrowRight className="ml-1 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 bg-white">
              <div className="aspect-video bg-gradient-to-br from-blue-200 to-blue-300 rounded-t-lg"></div>
              <CardHeader>
                <Badge className="w-fit bg-blue-100 text-blue-700">Meditation</Badge>
                <CardTitle className="text-xl">5 Meditation Techniques for Beginners</CardTitle>
                <CardDescription>
                  Simple yet effective meditation practices to start your mindfulness journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="text-blue-600 hover:text-blue-700 p-0">
                  Read More <ArrowRight className="ml-1 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 bg-white">
              <div className="aspect-video bg-gradient-to-br from-purple-200 to-purple-300 rounded-t-lg"></div>
              <CardHeader>
                <Badge className="w-fit bg-purple-100 text-purple-700">Yoga</Badge>
                <CardTitle className="text-xl">AI in Yoga: The Future of Practice</CardTitle>
                <CardDescription>
                  How artificial intelligence is revolutionizing yoga practice and posture correction
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="text-purple-600 hover:text-purple-700 p-0">
                  Read More <ArrowRight className="ml-1 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 px-4 py-2">Customer Reviews</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">What Our Users Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from people who transformed their health with AyurMate
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-emerald-50 to-white border-emerald-100">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription className="text-gray-700 text-base">
                  "AyurMate's meditation sessions have completely transformed my daily routine. The personalized
                  approach really works!"
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-semibold">
                    S
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Sarah Johnson</div>
                    <div className="text-sm text-gray-600">Wellness Enthusiast</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-100">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription className="text-gray-700 text-base">
                  "The Maitri-AI chatbot is incredibly knowledgeable. It's like having a personal Ayurvedic consultant
                  available 24/7."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    R
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Raj Patel</div>
                    <div className="text-sm text-gray-600">Software Engineer</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-white border-purple-100">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription className="text-gray-700 text-base">
                  "The yoga posture detection is amazing! It's helped me improve my form and prevent injuries during
                  practice."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    M
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Maya Chen</div>
                    <div className="text-sm text-gray-600">Yoga Instructor</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leading Healthcare Providers Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-4 py-2">Trusted Partners</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Leading Healthcare Providers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Partnered with top healthcare institutions to bring you the best care
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <Card className="bg-white hover:shadow-lg transition-all duration-300 text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Apollo Hospitals</h3>
              <p className="text-sm text-gray-600">Leading healthcare network</p>
            </Card>

            <Card className="bg-white hover:shadow-lg transition-all duration-300 text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fortis Healthcare</h3>
              <p className="text-sm text-gray-600">Integrated healthcare delivery</p>
            </Card>

            <Card className="bg-white hover:shadow-lg transition-all duration-300 text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Max Healthcare</h3>
              <p className="text-sm text-gray-600">Premium healthcare services</p>
            </Card>

            <Card className="bg-white hover:shadow-lg transition-all duration-300 text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AIIMS</h3>
              <p className="text-sm text-gray-600">All India Institute of Medical Sciences</p>
            </Card>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-4 py-2">About AyurMate</Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Bridging Ancient Wisdom with Modern Technology
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                AyurMate was founded with a vision to make holistic healthcare accessible to everyone. We combine the
                time-tested principles of Ayurveda with cutting-edge AI technology to provide personalized wellness
                solutions.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                  <span className="text-gray-700">Evidence-based Ayurvedic practices</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                  <span className="text-gray-700">AI-powered personalization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                  <span className="text-gray-700">Certified healthcare professionals</span>
                </div>
              </div>
              <Button
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white px-8 py-4 rounded-full"
              >
                Learn More About Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-3xl blur-3xl opacity-20"></div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="About AyurMate"
                width={600}
                height={500}
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">Ready to Transform Your Health?</h2>
            <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
              Join thousands of users who have already started their wellness journey with AyurMate. Begin your
              personalized health transformation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consult">
                <Button
                  size="lg"
                  className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Calendar className="mr-2 w-5 h-5" />
                  Book Consultation
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-4 rounded-full bg-transparent"
              >
                Download App
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">AyurMate</span>
              </div>
              <p className="text-gray-400">Your trusted partner in holistic healthcare and wellness journey.</p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Meditation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Maitri-AI Chatbot
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Yoga Detection
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Health Consultation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>support@ayurmate.com</li>
                <li>+91 9356150677</li>
                <li>Mohali,India</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AyurMate. All rights reserved. Made with ❤️ for your wellness.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
