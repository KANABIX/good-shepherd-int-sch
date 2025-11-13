import Hero from '@/components/hero';
import ReviewCard from '@/components/review-card';
import StatsCard from '@/components/stats-card';
import GalleryGrid from '@/components/gallery-grid';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';
import {
  GraduationCap,
  Users,
  Award,
  BookOpen,
  Target,
  Heart,
  Globe,
  Lightbulb,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';

export default function Home() {
  const reviews = [
    {
      name: 'Sarah Mills',
      review: 'Good Shepherd is a great school to choose',
      timeAgo: '4 months ago',
    },
    {
      name: 'Kweku Asare',
      review: 'Good Shepherd is the best school my kids have ever gone',
      timeAgo: '2 years ago',
    },
    {
      name: 'Moses nii noi',
      review: 'Is cool and comfortable',
      timeAgo: '5 years ago',
    },
    {
      name: 'Esther Adutwumwaa',
      review: 'Neat school',
      timeAgo: '3 years ago',
    },
  ];

  const galleryImages = [
    { src: '/kgstudents.jpg', alt: 'Kindergarten Students' },
    { src: '/kidsandteacher.jpg', alt: 'Students with Teacher' },
    { src: '/kidsatcathering.jpg', alt: 'Students at Gathering' },
    { src: '/kidsatparade.jpg', alt: 'Students at Parade' },
    { src: '/studenstatparade2.jpg', alt: 'School Parade' },
    { src: '/studenstattheictlaboratory.jpg', alt: 'ICT Laboratory' },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-[#445df1]">About Us</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Welcome to Good Shepherd International School
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At Good Shepherd International School, we are committed to providing 
                quality education that nurtures the whole child. Our mission is to 
                develop young minds who are academically excellent, morally upright, 
                and socially responsible.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With experienced educators, modern facilities, and a caring environment, 
                we create the perfect foundation for your child&apos;s future success. Our 
                curriculum is designed to meet international standards while embracing 
                Ghanaian values and culture.
              </p>
              <Link href="/about">
                <Button className="bg-[#445df1] hover:bg-[#3347c7]">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/kidsandteacher.jpg"
                alt="Students and Teachers"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Why Choose Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Makes Us Special
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide a holistic education that prepares students for success 
              in academics and life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-[#445df1]/10 rounded-full flex items-center justify-center">
                    <Award className="w-8 h-8 text-[#445df1]" />
                  </div>
                </div>
                <CardTitle className="text-xl">Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Committed to academic excellence with proven track record of 
                  outstanding results.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-[#445df1]/10 rounded-full flex items-center justify-center">
                    <Users className="w-8 h-8 text-[#445df1]" />
                  </div>
                </div>
                <CardTitle className="text-xl">Community</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Strong community of parents, teachers, and students working 
                  together for success.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-[#445df1]/10 rounded-full flex items-center justify-center">
                    <Lightbulb className="w-8 h-8 text-[#445df1]" />
                  </div>
                </div>
                <CardTitle className="text-xl">Modern Facilities</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  State-of-the-art classrooms, ICT labs, and learning resources 
                  for 21st century education.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-[#445df1]/10 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-[#445df1]" />
                  </div>
                </div>
                <CardTitle className="text-xl">Caring Environment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Nurturing and supportive environment where every child feels 
                  valued and safe.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-16 md:py-24 bg-[#445df1] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <GraduationCap className="w-12 h-12" />
              </div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12" />
              </div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <BookOpen className="w-12 h-12" />
              </div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Dedicated Teachers</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12" />
              </div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Academics Preview Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl order-2 lg:order-1">
              <Image
                src="/studenstattheictlaboratory.jpg"
                alt="Students in ICT Laboratory"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <Badge className="mb-4 bg-[#445df1]">Academics</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                World-Class Education Programs
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our comprehensive curriculum covers all key learning areas, from 
                early childhood education through primary and secondary levels. We 
                blend traditional academic excellence with modern teaching methods 
                and technology.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#445df1] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Kindergarten</h4>
                    <p className="text-gray-600">Foundation learning through play and exploration</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#445df1] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Primary School</h4>
                    <p className="text-gray-600">Building strong academic foundations</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#445df1] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">ICT & Modern Learning</h4>
                    <p className="text-gray-600">Technology-integrated education for the digital age</p>
                  </div>
                </li>
              </ul>
              <Link href="/academics">
                <Button className="bg-[#445df1] hover:bg-[#3347c7]">
                  Explore Our Programs
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Preview Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-[#445df1]">Admissions</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Join Our School Community
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We welcome applications throughout the year. Our admissions process 
                is designed to be straightforward and transparent, ensuring that we 
                find the right fit for your child&apos;s educational journey.
              </p>
              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">Admission Process:</h3>
                <ol className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-[#445df1] text-white rounded-full flex items-center justify-center text-sm">
                      1
                    </span>
                    <span>Submit application form and required documents</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-[#445df1] text-white rounded-full flex items-center justify-center text-sm">
                      2
                    </span>
                    <span>Schedule an assessment and school tour</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-[#445df1] text-white rounded-full flex items-center justify-center text-sm">
                      3
                    </span>
                    <span>Receive admission decision and enrollment details</span>
                  </li>
                </ol>
              </div>
              <Link href="/admissions">
                <Button className="bg-[#445df1] hover:bg-[#3347c7]">
                  Start Application
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/kidsatparade.jpg"
                alt="Students at School Parade"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Gallery</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Life at Good Shepherd
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our vibrant school community through photos of daily activities, 
              events, and special moments.
            </p>
          </div>
          <GalleryGrid images={galleryImages} columns={3} />
          <div className="text-center mt-8">
            <Link href="/gallery">
              <Button variant="outline" className="border-[#445df1] text-[#445df1] hover:bg-[#445df1] hover:text-white">
                View Full Gallery
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Parents Say About Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hear from our satisfied parents about their experience with Good Shepherd 
              International School.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard key={index} {...review} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Contact Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Visit us or reach out to learn more about how we can help your child succeed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Card className="mb-6">
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-[#445df1]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Location</h3>
                        <p className="text-gray-600">
                          Accra, Ghana<br />
                          Plus Code: HPJ4+XW Accra
                        </p>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-[#445df1]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                        <a href="tel:+233208163186" className="text-gray-600 hover:text-[#445df1]">
                          +233 20 816 3186
                        </a>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-[#445df1]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">Opening Hours</h3>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div className="flex justify-between">
                            <span>Monday - Tuesday:</span>
                            <span>6:30am - 4pm</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Wednesday:</span>
                            <span>6am - 4pm</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Thursday:</span>
                            <span>6am - 4pm</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Friday:</span>
                            <span>6:30am - 4pm</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Weekend:</span>
                            <span>Closed</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Link href="/contact">
                <Button className="w-full bg-[#445df1] hover:bg-[#3347c7]">
                  Visit Contact Page
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.895231575683!2d-0.2927059999999999!3d5.5825019338534485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf991d55a2ed73%3A0x1d7d77b22750b0a!2sGood%20Shepherd%20International%20School!5e0!3m2!1sen!2sgh!4v1763071666207!5m2!1sen!2sgh"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
