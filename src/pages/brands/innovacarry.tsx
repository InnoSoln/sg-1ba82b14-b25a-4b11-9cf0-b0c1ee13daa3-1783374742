import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Users, Target, CheckCircle, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InnovaCarryBrand() {
  return (
    <>
      <SEO 
        title="InnovaCarry™ | Professional Training & Certification"
        description="Professional training programs, skill development courses, and industry certifications for career advancement."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-purple-900 via-purple-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(168,85,247,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <GraduationCap className="w-4 h-4 text-purple-300" />
              <span className="text-sm text-slate-200">Professional Training & Certification</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              InnovaCarry™
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
              Empowering professionals with industry-recognized training programs, skill development courses, and career-advancing certifications.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8">
                  Explore Programs
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#programs">
                <Button size="lg" variant="outline" className="border-white/30 hover:bg-white/10 text-white">
                  View Courses
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                  About InnovaCarry™
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  InnovaCarry™ is the training and certification division of InnoSoln Limited, providing professional development programs across technology, business, and specialized skills.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  We partner with industry leaders and certification bodies to deliver high-quality training that meets current market demands and employer requirements.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  Our programs combine practical hands-on training with industry-recognized certifications to accelerate career advancement.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-purple-50 dark:bg-purple-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">5000+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Students Trained</div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">50+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Courses Offered</div>
                </div>
                <div className="bg-green-50 dark:bg-green-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">95%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Pass Rate</div>
                </div>
                <div className="bg-orange-50 dark:bg-orange-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">20+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Industry Partnerships</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section id="programs" className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Training Programs
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Comprehensive professional development across multiple domains.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Technology Training</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Cutting-edge technology courses including software development, cloud computing, and cybersecurity.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>Full Stack Development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>Cloud Certifications (AWS, Azure)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>Cybersecurity Fundamentals</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Business Skills</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Essential business training including management, leadership, and project management certifications.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Project Management (PMP, Agile)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Business Analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Leadership Development</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Professional Certifications</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Industry-recognized certification preparation programs to boost your credentials.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>CompTIA Certifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>Microsoft Certifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>ITIL & ITSM</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <BookOpen className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Specialized Skills</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Focused training in specialized areas including data science, digital marketing, and design.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>Data Science & Analytics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>Digital Marketing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>UX/UI Design</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-6">
                  <CheckCircle className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Corporate Training</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Customized training programs designed for organizational teams and enterprise clients.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>Team Upskilling Programs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>Custom Curriculum Development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>On-site Training Options</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-6">
                  <GraduationCap className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Career Development</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Comprehensive career support including resume building, interview prep, and job placement assistance.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>Career Counseling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>Resume & Portfolio Review</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>Job Placement Support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose InnovaCarry */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Why Choose InnovaCarry™
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Your partner for professional growth and career advancement.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Industry-Recognized</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Certifications and training programs recognized by leading employers worldwide.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Expert Instructors</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Learn from industry professionals with real-world experience and teaching expertise.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Flexible Learning</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Online, in-person, and hybrid training options to fit your schedule and learning style.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Start Your Learning Journey
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Explore our training programs and take the next step in your professional development.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-purple-900 px-8">
                Enroll Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}