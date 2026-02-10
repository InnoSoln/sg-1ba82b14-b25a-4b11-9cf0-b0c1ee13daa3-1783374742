import { SEO } from "@/components/SEO";
import { Linkedin, Mail, GraduationCap, Briefcase, Award, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Founder() {
  return (
    <>
      <SEO 
        title="Founder - Akash Islam | InnoSoln Limited"
        description="Meet Akash Islam, the founder and visionary behind InnoSoln Limited and its portfolio of innovative brands."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                  <Award className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-slate-300">Founder & CEO</span>
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                  Akash Islam
                </h1>
                
                <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                  Entrepreneur, technologist, and business strategist building a multi-brand ecosystem focused on innovation, quality, and sustainable growth.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Mail className="mr-2 w-5 h-5" />
                      Get in Touch
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-white">
                    <Linkedin className="mr-2 w-5 h-5" />
                    LinkedIn
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-6xl font-bold text-white">AI</span>
                    </div>
                    <p className="text-slate-400 text-sm">Professional photo coming soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8">
              About Akash Islam
            </h2>
            
            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300">
              <p>
                Akash Islam is the founder and CEO of InnoSoln Limited, a corporate group managing a diverse portfolio of brands across technology, media, advisory, training, and service sectors.
              </p>
              
              <p>
                With a background in technology and business strategy, Akash founded InnoSoln Limited with a vision to build multiple specialized brands that operate independently while benefiting from shared resources and institutional governance.
              </p>
              
              <p>
                His approach combines entrepreneurial agility with corporate structure, allowing each brand to maintain its unique identity and market focus while adhering to group-wide standards of quality, compliance, and customer service.
              </p>
              
              <p>
                Under his leadership, InnoSoln Limited has established seven active brands serving diverse markets, with plans for continued expansion and strategic partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Philosophy */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Leadership Philosophy
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Core principles guiding InnoSoln Limited's strategic direction.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Long-term Focus</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Building sustainable businesses that create lasting value rather than chasing short-term gains.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-6">
                  <Briefcase className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Quality First</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Maintaining high standards across all brands and refusing to compromise on quality or integrity.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-6">
                  <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Continuous Learning</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Adapting to market changes and embracing innovation while staying true to core values.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Built */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Brands Under Leadership
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Seven specialized brands built and managed under InnoSoln Limited.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "InnoSoln™",
                "BizzDoc™ Advisory",
                "Bangla Archive™ LLC",
                "Bangla Affairs™ LLC",
                "InnovaCarry™",
                "Travelaway.xyz",
                "Jatno.org"
              ].map((brand, idx) => (
                <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{brand}</h3>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link href="/ecosystem">
                <Button size="lg" className="bg-slate-900 dark:bg-white hover:bg-slate-800 text-white dark:text-slate-900">
                  Explore All Brands
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Connect with Akash Islam
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Interested in partnerships, collaborations, or business inquiries? Get in touch.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                <Mail className="mr-2 w-5 h-5" />
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}