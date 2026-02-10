import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, FileText, CheckCircle, Users, Globe, Building2, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BizzDocBrand() {
  return (
    <>
      <SEO 
        title="BizzDoc™ Advisory | Business & Documentation Services"
        description="Professional business advisory, documentation services, and compliance support for enterprises."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-green-900 via-green-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,197,94,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <FileText className="w-4 h-4 text-green-300" />
              <span className="text-sm text-slate-200">Business & Documentation Services</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              BizzDoc™ Advisory
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
              Professional business advisory, comprehensive documentation services, and compliance support for growing enterprises.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline" className="border-white/30 hover:bg-white/10 text-white">
                  Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About BizzDoc */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                  About BizzDoc™ Advisory
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  BizzDoc™ Advisory is the business services division of InnoSoln Limited, providing expert advisory, documentation, and compliance services to businesses of all sizes.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  We help companies establish proper business structures, create professional documentation, ensure regulatory compliance, and develop strategic business plans.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  Our team of experienced advisors works closely with clients to deliver tailored solutions that support sustainable business growth.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-green-50 dark:bg-green-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">200+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Businesses Served</div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">15+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Years Experience</div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">98%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Client Satisfaction</div>
                </div>
                <div className="bg-orange-50 dark:bg-orange-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">50+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Industries Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Our Services
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Comprehensive business support services for your success.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-6">
                  <Building2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Business Formation</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Complete support for business registration, licensing, and legal structure setup.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>Company Registration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>Licensing Support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>Legal Structure Advisory</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Documentation Services</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Professional preparation of business documents, contracts, and agreements.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Contract Drafting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Policy Development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Proposal Writing</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Compliance Support</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Ensure your business meets all regulatory and legal requirements.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>Regulatory Compliance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>Compliance Audits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>Risk Assessment</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Business Advisory</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Strategic guidance for business growth, operations, and management.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>Strategic Planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>Operations Consulting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>Growth Strategy</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-6">
                  <CheckCircle className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Quality Assurance</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Implement quality management systems and industry certifications.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>ISO Certification Support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>Process Documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>QA Implementation</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">International Business</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Support for businesses expanding into international markets.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>Market Entry Strategy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>Cross-border Compliance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>International Documentation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose BizzDoc */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Why Choose BizzDoc™ Advisory
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Your trusted partner for business growth and compliance.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Expert Advisors</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Experienced team with deep knowledge across multiple industries and business areas.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Compliance First</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Ensuring all documentation and processes meet regulatory standards and best practices.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Personalized Service</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Tailored solutions that address your specific business needs and challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Strengthen Your Business Foundation?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Contact us to discuss how BizzDoc™ Advisory can support your business goals.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-green-900 px-8">
                Get in Touch
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}