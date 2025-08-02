import { Heart, Users, Award, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 elegant-gradient">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-gray-800 mb-6">About Us</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Passionate about creating unforgettable wedding experiences that reflect your unique love story.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded with a passion for creating magical moments, Elegant Weddings has been bringing dream weddings
                to life for over a decade. We believe that every couple deserves a wedding that perfectly reflects their
                unique love story.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our team of experienced wedding planners works tirelessly to ensure every detail is perfect, from the
                initial consultation to the last dance. We pride ourselves on our attention to detail, creativity, and
                commitment to excellence.
              </p>
              <p className="text-lg text-gray-600">
                With hundreds of successful weddings under our belt, we've learned that the most beautiful weddings are
                those that truly represent the couple's personality and style.
              </p>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=500&width=600"
                alt="Our wedding planning team"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-800 mb-4">Our Achievements</h2>
            <p className="text-xl text-gray-600">Numbers that speak to our commitment and success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Heart className="h-12 w-12 text-rose-400" />,
                number: "500+",
                label: "Happy Couples",
              },
              {
                icon: <Users className="h-12 w-12 text-rose-400" />,
                number: "50+",
                label: "Team Members",
              },
              {
                icon: <Award className="h-12 w-12 text-rose-400" />,
                number: "25+",
                label: "Awards Won",
              },
              {
                icon: <Clock className="h-12 w-12 text-rose-400" />,
                number: "10+",
                label: "Years Experience",
              },
            ].map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">{stat.icon}</div>
                  <div className="font-playfair text-4xl font-bold text-gray-800 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The passionate professionals behind your perfect day</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Lead Wedding Planner",
                image: "/placeholder.svg?height=300&width=300",
              },
              {
                name: "Michael Chen",
                role: "Event Coordinator",
                image: "/placeholder.svg?height=300&width=300",
              },
              {
                name: "Emily Rodriguez",
                role: "Design Specialist",
                image: "/placeholder.svg?height=300&width=300",
              },
            ].map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-semibold text-xl mb-2">{member.name}</h3>
                  <p className="text-rose-600 font-medium">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
