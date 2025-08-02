import Link from "next/link"
import { ArrowRight, Star, Users, Calendar, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center elegant-gradient">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-gray-800 mb-6">
            Your Dream Wedding
            <span className="block bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent">
              Awaits
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Creating magical moments and unforgettable memories with elegance, sophistication, and attention to every
            detail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rose-gold-gradient text-white hover:opacity-90 transition-opacity">
              <Link href="/contact">
                Start Planning <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-rose-400 text-rose-600 hover:bg-rose-50 bg-transparent"
            >
              <Link href="/gallery">View Our Work</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We bring years of experience and passion to make your special day absolutely perfect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Star className="h-8 w-8 text-rose-400" />,
                title: "Premium Quality",
                description: "Only the finest vendors and highest quality services for your special day.",
              },
              {
                icon: <Users className="h-8 w-8 text-rose-400" />,
                title: "Expert Team",
                description: "Professional wedding planners with years of experience and creativity.",
              },
              {
                icon: <Calendar className="h-8 w-8 text-rose-400" />,
                title: "Full Planning",
                description: "Complete wedding planning from engagement to honeymoon send-off.",
              },
              {
                icon: <Award className="h-8 w-8 text-rose-400" />,
                title: "Award Winning",
                description: "Recognized for excellence in wedding planning and customer satisfaction.",
              },
            ].map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <h3 className="font-semibold text-xl mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 rose-gold-gradient">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Plan Your Perfect Day?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's create something beautiful together. Contact us today for a consultation.
          </p>
          <Button asChild size="lg" className="bg-white text-rose-600 hover:bg-gray-100">
            <Link href="/contact">
              Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
