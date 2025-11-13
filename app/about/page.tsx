import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import { Award, Users, Heart, Target, BookOpen, Globe, Trophy, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-[#445df1] to-[#3347c7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <Badge className="mb-4 bg-white text-[#445df1]">About Us</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            About Good Shepherd International School
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Building a Legacy of Excellence in Education Since Our Foundation
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-t-4 border-t-[#445df1]">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  To provide quality education that develops the intellectual, moral, social, 
                  and physical potential of every student. We strive to create a nurturing 
                  environment where children can grow into confident, responsible, and 
                  productive members of society.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#445df1]">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  To be the leading educational institution in Ghana, recognized for academic 
                  excellence, character development, and innovative teaching methods. We envision 
                  a community of learners who are equipped to excel locally and compete globally.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/schoolmaster.jpg"
                alt="School Leadership"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <Badge className="mb-4 bg-[#445df1]">Our Story</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                A Journey of Excellence
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Good Shepherd International School was founded with a vision to provide 
                world-class education to children in Accra and the surrounding communities. 
                Our journey began with a small group of dedicated educators who believed 
                that every child deserves access to quality education.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Over the years, we have grown from a modest beginning into one of the most 
                respected educational institutions in the region. Our commitment to academic 
                excellence, character development, and holistic education has remained 
                unwavering throughout our journey.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we continue to build on our legacy, embracing innovation while 
                maintaining the core values that have made us successful. We are proud of 
                our past and excited about our future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-white" id="values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Core Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Stand For
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our values guide everything we do and shape the character of our students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-[#445df1]/10 rounded-full flex items-center justify-center">
                    <Award className="w-8 h-8 text-[#445df1]" />
                  </div>
                </div>
                <CardTitle>Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We strive for the highest standards in all we do, encouraging students 
                  to reach their full potential.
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
                <CardTitle>Integrity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We uphold honesty, transparency, and ethical behavior in all our 
                  interactions and decisions.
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
                <CardTitle>Community</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We foster a strong sense of belonging and collaboration among students, 
                  staff, and families.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-[#445df1]/10 rounded-full flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-[#445df1]" />
                  </div>
                </div>
                <CardTitle>Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We embrace modern teaching methods and technology to enhance learning 
                  experiences.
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
                <CardTitle>Compassion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We promote empathy, kindness, and respect for all members of our 
                  community and beyond.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-[#445df1]/10 rounded-full flex items-center justify-center">
                    <Star className="w-8 h-8 text-[#445df1]" />
                  </div>
                </div>
                <CardTitle>Leadership</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We develop confident leaders who can make positive contributions to 
                  their communities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 md:py-24 bg-gray-50" id="history">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">History</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Milestones
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Key moments that have shaped our journey to becoming a leading educational institution.
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-20 h-20 bg-[#445df1] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    Year 1
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Foundation</h3>
                    <p className="text-gray-600">
                      Good Shepherd International School was established with a mission to 
                      provide quality education to children in Accra. We started with a small 
                      group of passionate educators and a handful of students.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-20 h-20 bg-[#445df1] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    Year 5
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Expansion</h3>
                    <p className="text-gray-600">
                      We expanded our facilities to accommodate growing enrollment and 
                      introduced new programs including our ICT laboratory and modern 
                      learning resources.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-20 h-20 bg-[#445df1] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    Year 10
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Recognition</h3>
                    <p className="text-gray-600">
                      Achieved recognition as one of the leading schools in the region, with 
                      outstanding academic results and a strong reputation for excellence in 
                      education.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-20 h-20 bg-[#445df1] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    Today
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Continued Growth</h3>
                    <p className="text-gray-600">
                      We continue to innovate and grow, serving hundreds of students with 
                      world-class facilities, experienced teachers, and a comprehensive 
                      curriculum that prepares students for success.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Awards & Achievements Section */}
      <section className="py-16 md:py-24 bg-white" id="awards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Awards & Achievements</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Track Record of Excellence
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Recognition and achievements that reflect our commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-center mb-4">
                  <Trophy className="w-16 h-16 text-[#445df1]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Academic Excellence</h3>
                <p className="text-gray-600">
                  Consistently achieving outstanding results in national examinations and 
                  academic competitions.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-center mb-4">
                  <Award className="w-16 h-16 text-[#445df1]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Community Recognition</h3>
                <p className="text-gray-600">
                  Recognized by parents and community leaders for our contribution to 
                  education in Accra.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-center mb-4">
                  <Star className="w-16 h-16 text-[#445df1]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Student Success</h3>
                <p className="text-gray-600">
                  Proud of our students who have gone on to excel in higher education and 
                  various careers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Alumni Section */}
      <section className="py-16 md:py-24 bg-gray-50" id="alumni">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Alumni</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Proud Alumni
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our former students continue to make us proud with their achievements and 
              contributions to society.
            </p>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="pt-6">
              <p className="text-gray-600 mb-6 leading-relaxed">
                We are proud of our alumni who have gone on to achieve great things in 
                various fields including medicine, engineering, business, arts, and public 
                service. They are a testament to the quality education and values we instill 
                in our students.
              </p>
              <Separator className="my-6" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Alumni Network</h4>
                  <p className="text-gray-600 text-sm">
                    Stay connected with fellow alumni through our growing network and 
                    participate in mentorship programs.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Success Stories</h4>
                  <p className="text-gray-600 text-sm">
                    Many of our alumni have returned to share their experiences and inspire 
                    current students to pursue their dreams.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is the school&apos;s motto?</AccordionTrigger>
              <AccordionContent>
                Our motto embodies our commitment to nurturing excellence and building 
                character in every student. It guides our approach to education and shapes 
                our school culture.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>What makes Good Shepherd unique?</AccordionTrigger>
              <AccordionContent>
                We combine academic excellence with character development, modern facilities 
                with personalized attention, and international standards with Ghanaian values. 
                Our caring environment ensures every child feels valued and supported.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Do you offer extracurricular activities?</AccordionTrigger>
              <AccordionContent>
                Yes, we offer a wide range of extracurricular activities including sports, 
                arts, music, drama, and various clubs that help students develop their 
                talents and interests beyond the classroom.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>What are the class sizes?</AccordionTrigger>
              <AccordionContent>
                We maintain reasonable class sizes to ensure personalized attention for 
                each student. This allows our teachers to address individual learning needs 
                and foster meaningful relationships with students.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </div>
  );
}

