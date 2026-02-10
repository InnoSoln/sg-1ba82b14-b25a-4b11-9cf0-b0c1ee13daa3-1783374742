import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, Code, Zap, Shield, Globe, Server, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InnoSolnBrand() {
  return (
    <>
      <SEO 
        title="InnoSoln™ | IT & Automation Solutions"
        description="Comprehensive IT services, automation solutions, and digital transformation for businesses of all sizes."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <Code className="w-4 h-4 text-blue-300" />
              <span className="text-sm text-slate-200">IT & Automation Solutions</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              InnoSoln™
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
              Empowering businesses with cutting-edge IT solutions, automation technologies, and digital transformation services.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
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

      {/* About InnoSoln */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                  About InnoSoln™
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  InnoSoln™ is the technology flagship of InnoSoln Limited, specializing in IT infrastructure, automation solutions, and digital transformation services.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  We help businesses modernize their operations through custom software development, cloud migration, process automation, and comprehensive IT support.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  From startups to enterprises, we deliver scalable technology solutions that drive efficiency, reduce costs, and enable growth.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-blue-50 dark:bg-blue-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">100+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Projects Delivered</div>
                </div>
                <div className="bg-green-50 dark:bg-green-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">24/7</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Support Available</div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">50+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Enterprise Clients</div>
                </div>
                <div className="bg-orange-50 dark:bg-orange-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">99.9%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Uptime SLA</div>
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
                Comprehensive IT solutions tailored to your business needs.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <Code className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Custom Software Development</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Tailored software solutions built with modern technologies to meet your specific business requirements.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Web Applications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Mobile Apps (iOS & Android)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                    <span>Enterprise Software</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Process Automation</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Streamline operations and reduce manual work through intelligent automation solutions.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>Workflow Automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>RPA Implementation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                    <span>API Integrations</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-6">
                  <Cloud className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Cloud Solutions</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Migrate to the cloud and leverage scalable infrastructure for your applications.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>Cloud Migration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>Infrastructure Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
                    <span>DevOps Services</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <Server className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">IT Infrastructure</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Build and maintain robust IT infrastructure for optimal performance and reliability.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>Network Setup & Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>Server Administration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5" />
                    <span>Database Management</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Cybersecurity</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Protect your business with comprehensive security solutions and best practices.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>Security Audits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>Penetration Testing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-1.5" />
                    <span>Compliance Support</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Digital Transformation</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Modernize your business with strategic technology adoption and implementation.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>Technology Consulting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>Legacy System Modernization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-1.5" />
                    <span>Change Management</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose InnoSoln */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Why Choose InnoSoln™
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Trusted partner for businesses seeking reliable IT solutions.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Enterprise-Grade Quality</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Solutions built to enterprise standards with rigorous testing and quality assurance.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Fast Delivery</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Agile development processes ensuring timely delivery without compromising quality.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Global Standards</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Following international best practices and compliance frameworks in all projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get in touch to discuss your IT needs and discover how InnoSoln™ can help.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-blue-900 px-8">
                Contact Us Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}