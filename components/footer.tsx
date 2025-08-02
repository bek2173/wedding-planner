import { Heart, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-rose-400" />
              <span className="font-playfair text-2xl font-bold">Elegant Weddings</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Creating magical moments and unforgettable memories for your special day. Let us turn your dream wedding
              into reality with our expert planning and attention to detail.
            </p>
            <div className="flex space-x-4">
              <Instagram className="h-6 w-6 text-gray-400 hover:text-rose-400 cursor-pointer transition-colors" />
              <Facebook className="h-6 w-6 text-gray-400 hover:text-rose-400 cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-rose-400 cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-rose-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-rose-400" />
                <span className="text-gray-300">hello@elegantweddings.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-rose-400" />
                <span className="text-gray-300">123 Wedding Ave, City, State</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-rose-400 cursor-pointer transition-colors">Wedding Planning</li>
              <li className="hover:text-rose-400 cursor-pointer transition-colors">Event Coordination</li>
              <li className="hover:text-rose-400 cursor-pointer transition-colors">Venue Selection</li>
              <li className="hover:text-rose-400 cursor-pointer transition-colors">Floral Design</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Elegant Weddings. All rights reserved. Made with <Heart className="inline h-4 w-4 text-rose-400" />{" "}
            for love.
          </p>
        </div>
      </div>
    </footer>
  )
}
