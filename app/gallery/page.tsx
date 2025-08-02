"use client"

import { useState } from "react"
import { X } from "lucide-react"

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const galleryImages = [
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Outdoor wedding ceremony",
      category: "Ceremonies",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Luxury reception ballroom",
      category: "Receptions",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Beautiful floral arrangements",
      category: "Florals",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Elegant wedding cake",
      category: "Cakes",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Bridal bouquet",
      category: "Florals",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Elegant table setting",
      category: "Decor",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Beach wedding ceremony",
      category: "Ceremonies",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Reception dance floor",
      category: "Receptions",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Floral wedding arch",
      category: "Decor",
    },
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 elegant-gradient">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-gray-800 mb-6">Our Gallery</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of beautiful weddings and get inspired for your special day.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-300"
                onClick={() => setSelectedImage(image.src)}
              >
                <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-sm font-medium mb-1">{image.category}</p>
                    <p className="text-lg font-semibold">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-rose-400 transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={selectedImage || "/placeholder.svg"}
              alt="Enlarged gallery image"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Categories Section */}
      <section className="py-20 bg-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-800 mb-4">Our Specialties</h2>
            <p className="text-xl text-gray-600">From intimate ceremonies to grand celebrations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Outdoor Ceremonies",
                description: "Beautiful garden and beach weddings with natural elegance.",
              },
              {
                title: "Luxury Receptions",
                description: "Grand ballroom celebrations with sophisticated styling.",
              },
              {
                title: "Intimate Gatherings",
                description: "Small, personal ceremonies with attention to detail.",
              },
              {
                title: "Destination Weddings",
                description: "Exotic locations and unique cultural experiences.",
              },
            ].map((category, index) => (
              <div key={index} className="text-center">
                <h3 className="font-semibold text-xl mb-3 text-gray-800">{category.title}</h3>
                <p className="text-gray-600">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
