import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, Newspaper, Globe, Users, TrendingUp, MessageCircle, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BanglaAffairsBrand() {
  return (
    <>
      <SEO 
        title="Bangla Affairs™ LLC | Bengali News & Current Affairs"
        description="Independent news, analysis, and current affairs coverage for Bengali-speaking audiences worldwide."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-red-900 via-red-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(239,68,68,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <Newspaper className="w-4 h-4 text-red-300" />
              <span className="text-sm text-slate-200">Bengali News & Current Affairs</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Bangla Affairs™ LLC
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
              Independent news coverage, in-depth analysis, and current affairs programming for Bengali-speaking audiences worldwide.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline" className="border-white/30 hover:bg-white/10 text-white">
                  Our Coverage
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
                  About Bangla Affairs™
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  Bangla Affairs™ LLC delivers independent news, current affairs coverage, and analytical journalism to Bengali-speaking audiences across the globe.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  We cover international affairs, regional developments, business news, technology trends, and cultural events affecting Bengali communities worldwide.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  Our commitment to factual reporting, balanced analysis, and journalistic integrity makes us a trusted source for Bengali news and information.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-red-50 dark:bg-red-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-red-600 dark:text-red-400 mb-2">5M+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Monthly Readers</div>
                </div>
                <div className="bg-orange-50 dark:bg-orange-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">1000+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Articles/Month</div>
                </div>
                <div className="bg-amber-50 dark:bg-amber-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">50+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Journalists</div>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">24/7</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">News Coverage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Areas */}
      <section id="services" className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Coverage Areas
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Comprehensive news and analysis across multiple sectors.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">International News</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Global developments, international relations, and geopolitical analysis relevant to Bengali audiences.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Business & Economy</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Market trends, economic analysis, business developments, and financial news.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Society & Culture</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Social trends, cultural developments, lifestyle stories, and community news.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mb-6">
                  <Tv className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Technology & Innovation</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Tech news, digital trends, innovation coverage, and science developments.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-6">
                  <MessageCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Opinion & Analysis</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Expert commentary, in-depth analysis, and editorial perspectives on current events.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <Newspaper className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Regional Coverage</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Dedicated coverage of South Asian affairs and Bengali diaspora communities globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Standards */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Our Editorial Standards
            </h2>
            
            <div className="space-y-6">
              <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Independence</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Editorial decisions free from political, commercial, or other external pressures.
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Accuracy</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Rigorous fact-checking and verification processes for all published content.
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Balance</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Multiple perspectives represented in reporting, especially on controversial issues.
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Transparency</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Clear sourcing, corrections policy, and disclosure of potential conflicts of interest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Partner with Bangla Affairs™
            </h2>
            <p className="text-xl text-red-100 mb-8">
              Advertising, content partnerships, or media collaboration opportunities.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-red-900 px-8">
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}