import { SEO } from "@/components/SEO";
import { Building2, Users, Target, TrendingUp, Globe2, Shield } from "lucide-react";

export default function About() {
  return (
    <>
      <SEO 
        title="About InnoSoln Limited | Corporate Group & Multi-Brand Ecosystem"
        description="Learn about InnoSoln Limited, a parent company building and managing innovative brands across IT, media, advisory, and training sectors."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,119,198,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              About InnoSoln Limited
            </h1>
            <p className="text-xl sm:text-2xl text-slate-300 leading-relaxed">
              A parent company building and managing innovative brands across multiple industries with a focus on excellence, trust, and sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                  Who We Are
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  InnoSoln Limited is a corporate group that serves as the parent company for a diverse portfolio of specialized brands. Each brand operates independently while benefiting from shared resources, governance, and strategic direction.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  We focus on building businesses that solve real problems across IT automation, business advisory, media publishing, training certification, travel services, and caregiver support.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  Our approach combines institutional credibility with entrepreneurial agility, allowing each brand to thrive in its market while maintaining the highest standards of quality and compliance.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">7</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Active Brands</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">5</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Industry Sectors</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">2026</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Established</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">1</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Founder</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Our Core Values
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                The principles that guide every decision and action across our ecosystem.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Trust & Integrity</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Operating with transparency, ethical practices, and institutional governance standards.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Excellence First</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Delivering high-quality products and services that exceed expectations across all brands.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-6">
                  <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Sustainable Growth</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Building long-term value through strategic planning and responsible business practices.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Customer Focus</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Prioritizing customer needs and building solutions that create genuine value.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-6">
                  <Globe2 className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Global Standards</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Following international best practices and compliance frameworks across all operations.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-6">
                  <Building2 className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Brand Independence</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Each brand operates independently with its own identity while sharing group resources.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 p-10 rounded-2xl">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Mission</h3>
                <p className="text-lg text-slate-700 dark:text-slate-200">
                  To build and manage a portfolio of innovative brands that solve real-world problems across multiple industries, operating with institutional excellence and creating sustainable value for customers, partners, and stakeholders.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 p-10 rounded-2xl">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Vision</h3>
                <p className="text-lg text-slate-700 dark:text-slate-200">
                  To become a recognized corporate group known for building trustworthy, high-quality brands that set industry standards and make a positive impact in their respective markets globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}