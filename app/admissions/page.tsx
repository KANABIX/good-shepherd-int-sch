import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';
import {
  FileText,
  Users,
  Calendar,
  CheckCircle2,
  Phone,
  Mail,
  Download,
  ClipboardList,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

export default function AdmissionsPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-[#445df1] to-[#3347c7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <Badge className="mb-4 bg-white text-[#445df1]">Admissions</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Join Our School Community
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Begin your child&apos;s journey to academic excellence and personal growth
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-[#445df1]">Welcome</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                We&apos;re Excited to Welcome Your Family
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At Good Shepherd International School, we welcome applications throughout 
                the year. Our admissions process is designed to be straightforward and 
                transparent, ensuring we find the perfect fit for your child&apos;s educational 
                journey.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We accept students at all grade levels, subject to availability. Our dedicated 
                admissions team is here to guide you through every step of the process and 
                answer any questions you may have.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+233208163186">
                  <Button className="bg-[#445df1] hover:bg-[#3347c7]">
                    <Phone className="mr-2 w-4 h-4" />
                    Call: +233 20 816 3186
                  </Button>
                </a>
                <Link href="/contact">
                  <Button variant="outline" className="border-[#445df1] text-[#445df1]">
                    <Mail className="mr-2 w-4 h-4" />
                    Contact Admissions
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/kidsatparade.jpg"
                alt="Students at School"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Process */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Process</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple Admissions Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow these easy steps to complete your child&apos;s enrollment at Good Shepherd 
              International School.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="relative">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-[#445df1] rounded-full flex items-center justify-center text-white font-bold text-xl">
                1
              </div>
              <CardHeader className="pt-8">
                <div className="flex justify-center mb-4">
                  <FileText className="w-12 h-12 text-[#445df1]" />
                </div>
                <CardTitle className="text-center">Submit Application</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Complete and submit the application form along with required documents 
                  including birth certificate and previous school records.
                </p>
              </CardContent>
            </Card>

            <Card className="relative">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-[#445df1] rounded-full flex items-center justify-center text-white font-bold text-xl">
                2
              </div>
              <CardHeader className="pt-8">
                <div className="flex justify-center mb-4">
                  <Calendar className="w-12 h-12 text-[#445df1]" />
                </div>
                <CardTitle className="text-center">Assessment & Visit</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Schedule an assessment for your child and a tour of our facilities. 
                  This helps us understand your child&apos;s needs and shows you our school.
                </p>
              </CardContent>
            </Card>

            <Card className="relative">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-[#445df1] rounded-full flex items-center justify-center text-white font-bold text-xl">
                3
              </div>
              <CardHeader className="pt-8">
                <div className="flex justify-center mb-4">
                  <GraduationCap className="w-12 h-12 text-[#445df1]" />
                </div>
                <CardTitle className="text-center">Enrollment</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Receive admission decision and complete enrollment by paying fees. 
                  Your child is now ready to join our school family!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Badge className="mb-4 bg-[#445df1]">Requirements</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Required Documents
              </h2>
              <p className="text-gray-600 mb-6">
                Please prepare the following documents for your application:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                  <span className="text-gray-600">
                    Completed application form (available at school or downloadable)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                  <span className="text-gray-600">
                    Child&apos;s birth certificate (original and photocopy)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                  <span className="text-gray-600">
                    Recent passport-sized photographs (2 copies)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                  <span className="text-gray-600">
                    Previous school records and report cards (if applicable)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                  <span className="text-gray-600">
                    Immunization records and health certificate
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#445df1] flex-shrink-0 mt-1" />
                  <span className="text-gray-600">
                    Parent/guardian identification (Ghana Card or Passport)
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5 text-[#445df1]" />
                    Download Forms
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-[#445df1] transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">Application Form</h4>
                        <p className="text-sm text-gray-600">Complete student information form</p>
                      </div>
                      <Button variant="outline" size="sm" className="border-[#445df1] text-[#445df1]">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-[#445df1] transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">Medical Form</h4>
                        <p className="text-sm text-gray-600">Health and immunization records</p>
                      </div>
                      <Button variant="outline" size="sm" className="border-[#445df1] text-[#445df1]">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-[#445df1] transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">Parent Consent Form</h4>
                        <p className="text-sm text-gray-600">Authorization and consent document</p>
                      </div>
                      <Button variant="outline" size="sm" className="border-[#445df1] text-[#445df1]">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Need Help?</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Our admissions team is ready to assist you with the application process.
                    </p>
                    <Link href="/contact">
                      <Button variant="outline" size="sm" className="w-full">
                        Contact Admissions Team
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Fees Information */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Fees</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              School Fees Information
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer competitive fees with flexible payment plans to make quality education 
              accessible.
            </p>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Fee Structure
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Our fee structure varies by grade level and includes tuition, learning 
                    materials, and access to all school facilities. For detailed fee information, 
                    please contact our admissions office.
                  </p>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">What&apos;s Included:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Full academic curriculum</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Learning materials and textbooks</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Access to ICT and science labs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Library and resource center</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Sports and physical education</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Payment Options:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Termly payment plans</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Annual payment (with discount)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Bank transfer or cash payment</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#445df1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">Sibling discounts available</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <Separator />

                <div className="bg-[#445df1]/5 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <strong className="text-gray-900">Note:</strong> Registration and admission 
                    fees are separate from tuition fees. Please contact our admissions office 
                    for current fee schedules and payment plans.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#445df1]">Timeline</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Important Dates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <Calendar className="w-8 h-8 text-[#445df1] mb-2" />
                <CardTitle>Rolling Admissions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We accept applications year-round, subject to space availability in each 
                  grade level.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <ClipboardList className="w-8 h-8 text-[#445df1] mb-2" />
                <CardTitle>Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Assessments are scheduled within 2 weeks of application submission.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-[#445df1] mb-2" />
                <CardTitle>Start Dates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Students can join at the beginning of any term or by special arrangement.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#445df1] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Take the first step toward your child&apos;s bright future at Good Shepherd 
            International School.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+233208163186">
              <Button
                size="lg"
                className="bg-white text-[#445df1] hover:bg-gray-100"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Us: +233 20 816 3186
              </Button>
            </a>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Schedule a Visit
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

