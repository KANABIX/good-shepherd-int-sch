import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen,
  Users,
  Monitor,
  Palette,
  Music,
  Trophy,
  Globe,
  Calculator,
  Beaker,
  Languages,
  Heart,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export default function AcademicsPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-[#445df1] to-[#3347c7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <Badge className="mb-4 bg-white text-[#445df1]">Academics</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Academic Excellence for Every Child
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            A comprehensive curriculum designed to inspire learning and develop critical thinking skills
          </p>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Our Programs</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Education at Every Stage
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From early childhood to secondary education, we provide age-appropriate 
              learning experiences that build a strong foundation for future success.
            </p>
          </div>

          <Tabs defaultValue="kindergarten" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto gap-2 bg-transparent">
              <TabsTrigger
                value="kindergarten"
                className="data-[state=active]:bg-[#445df1] data-[state=active]:text-white h-auto py-4"
              >
                <div className="text-center">
                  <div className="text-lg font-semibold">Kindergarten</div>
                  <div className="text-sm opacity-80">Ages 3-5</div>
                </div>
              </TabsTrigger>
              <TabsTrigger
                value="primary"
                className="data-[state=active]:bg-[#445df1] data-[state=active]:text-white h-auto py-4"
              >
                <div className="text-center">
                  <div className="text-lg font-semibold">Primary School</div>
                  <div className="text-sm opacity-80">Ages 6-11</div>
                </div>
              </TabsTrigger>
              <TabsTrigger
                value="secondary"
                className="data-[state=active]:bg-[#445df1] data-[state=active]:text-white h-auto py-4"
              >
                <div className="text-center">
                  <div className="text-lg font-semibold">Secondary</div>
                  <div className="text-sm opacity-80">Ages 12+</div>
                </div>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="kindergarten" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="/kgstudents.jpg"
                    alt="Kindergarten Students"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Early Childhood Education
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Our kindergarten program provides a nurturing environment where young 
                    children develop social, emotional, and cognitive skills through play-based 
                    learning and structured activities.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Play-based learning that encourages creativity and exploration
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Early literacy and numeracy skills development
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Social and emotional learning in a safe environment
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Introduction to arts, music, and physical education
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="primary" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="/kidsandteacher.jpg"
                    alt="Primary School Students"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Primary School Education
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Our primary school curriculum builds strong academic foundations while 
                    fostering curiosity, critical thinking, and a love for learning. Students 
                    receive comprehensive education across all subject areas.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Core subjects: English, Mathematics, Science, Social Studies
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        ICT integration for 21st-century skills development
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Creative arts, music, and physical education programs
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Character development and life skills education
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="secondary" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="/studenstattheictlaboratory.jpg"
                    alt="Secondary School Students"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Secondary Education
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Our secondary program prepares students for higher education and future 
                    careers with rigorous academics, critical thinking development, and 
                    specialized subject offerings.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Advanced coursework in core and elective subjects
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Preparation for national and international examinations
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Career guidance and university preparation support
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                      <span className="text-gray-600">
                        Leadership opportunities and extracurricular activities
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-16 md:py-24 bg-gray-50" id="curriculum">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Curriculum</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Learning Areas
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our curriculum covers all essential subject areas to ensure well-rounded education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>Language Arts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  English language proficiency, reading comprehension, creative writing, 
                  and communication skills.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Calculator className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>Mathematics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Number operations, problem-solving, logical thinking, and practical 
                  mathematical applications.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Beaker className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>Sciences</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Biology, chemistry, physics, and environmental science with hands-on 
                  experiments and investigations.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>Social Studies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  History, geography, civics, and cultural studies to understand our world 
                  and society.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Monitor className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>ICT & Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Computer literacy, coding basics, digital citizenship, and technology 
                  integration across subjects.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>Creative Arts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Visual arts, music, drama, and creative expression to develop artistic 
                  talents and appreciation.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Trophy className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>Physical Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Sports, fitness, teamwork, and healthy lifestyle habits through various 
                  physical activities.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Languages className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Local languages and optional foreign language studies to promote 
                  multilingual capabilities.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-[#445df1]" />
                </div>
                <CardTitle>Character Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Values, ethics, social skills, and emotional intelligence development 
                  for well-rounded individuals.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 md:py-24 bg-white" id="facilities">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Facilities</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Modern Learning Environment
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              State-of-the-art facilities designed to enhance learning and provide the best 
              educational experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Monitor className="w-6 h-6 text-[#445df1]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      ICT Laboratory
                    </h3>
                    <p className="text-gray-600">
                      Modern computer lab equipped with latest technology for digital literacy 
                      and coding education.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-[#445df1]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Library & Resource Center
                    </h3>
                    <p className="text-gray-600">
                      Well-stocked library with diverse collection of books, digital resources, 
                      and quiet study spaces.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Beaker className="w-6 h-6 text-[#445df1]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Science Laboratories
                    </h3>
                    <p className="text-gray-600">
                      Fully equipped labs for practical experiments in biology, chemistry, 
                      and physics.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-[#445df1]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Modern Classrooms
                    </h3>
                    <p className="text-gray-600">
                      Spacious, well-lit classrooms with interactive whiteboards and 
                      comfortable learning spaces.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-6 h-6 text-[#445df1]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Sports Facilities
                    </h3>
                    <p className="text-gray-600">
                      Playgrounds and sports areas for various physical activities and 
                      recreational programs.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#445df1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-[#445df1]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Safe Environment
                    </h3>
                    <p className="text-gray-600">
                      Secure campus with wheelchair accessibility, medical facilities, and 
                      trained safety personnel.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 relative h-[400px] rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/studenstattheictlaboratory.jpg"
              alt="School Facilities"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#445df1] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Join Our Academic Community?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Give your child the gift of quality education in a nurturing environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions">
              <Button
                size="lg"
                className="bg-white text-[#445df1] hover:bg-gray-100"
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Schedule a Visit
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

