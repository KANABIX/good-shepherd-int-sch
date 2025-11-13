'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { X } from 'lucide-react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'classroom', name: 'Classrooms' },
    { id: 'events', name: 'Events' },
    { id: 'facilities', name: 'Facilities' },
    { id: 'students', name: 'Student Life' },
  ];

  const images = [
    {
      id: 1,
      src: '/kgstudents.jpg',
      alt: 'Kindergarten Students Learning',
      category: 'students',
    },
    {
      id: 2,
      src: '/kidsandteacher.jpg',
      alt: 'Students with Teacher',
      category: 'classroom',
    },
    {
      id: 3,
      src: '/kidsatcathering.jpg',
      alt: 'Students at School Gathering',
      category: 'events',
    },
    {
      id: 4,
      src: '/kidsatparade.jpg',
      alt: 'Students at School Parade',
      category: 'events',
    },
    {
      id: 5,
      src: '/studenstatparade2.jpg',
      alt: 'School Parade Event',
      category: 'events',
    },
    {
      id: 6,
      src: '/studenstattheictlaboratory.jpg',
      alt: 'Students in ICT Laboratory',
      category: 'facilities',
    },
    {
      id: 7,
      src: '/mainbuildingpicture.jpg',
      alt: 'School Main Building',
      category: 'facilities',
    },
    {
      id: 8,
      src: '/schoolmaster.jpg',
      alt: 'School Leadership',
      category: 'students',
    },
  ];

  const filteredImages =
    selectedCategory === 'all'
      ? images
      : images.filter((img) => img.category === selectedCategory);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-[#445df1] to-[#3347c7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <Badge className="mb-4 bg-white text-[#445df1]">Gallery</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Life at Good Shepherd
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Explore our vibrant school community through photos of daily activities, events, 
            and special moments
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                className={
                  selectedCategory === category.id
                    ? 'bg-[#445df1] hover:bg-[#3347c7]'
                    : 'border-[#445df1] text-[#445df1] hover:bg-[#445df1] hover:text-white'
                }
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer shadow-md hover:shadow-xl transition-shadow"
                onClick={() => setSelectedImage(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-semibold">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No images found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="relative max-w-5xl w-full h-[80vh]">
            <Image
              src={filteredImages[selectedImage].src}
              alt={filteredImages[selectedImage].alt}
              fill
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-4 text-center">
              <p className="text-white font-semibold">
                {filteredImages[selectedImage].alt}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4">
            <Button
              variant="outline"
              className="bg-white/10 border-white text-white hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(
                  selectedImage > 0 ? selectedImage - 1 : filteredImages.length - 1
                );
              }}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              className="bg-white/10 border-white text-white hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(
                  selectedImage < filteredImages.length - 1 ? selectedImage + 1 : 0
                );
              }}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Info Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Experience Our Community
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            These photos capture the essence of life at Good Shepherd International School - 
            from exciting classroom activities to memorable school events. We invite you to 
            visit us in person to experience our vibrant community firsthand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+233208163186">
              <Button className="bg-[#445df1] hover:bg-[#3347c7]">
                Call to Schedule a Visit
              </Button>
            </a>
            <Button
              variant="outline"
              className="border-[#445df1] text-[#445df1] hover:bg-[#445df1] hover:text-white"
              onClick={() => window.location.href = '/contact'}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

