import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, Film, BookOpen, Archive, Globe, Users, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BanglaArchiveBrand() {
  return (
    <>
      <SEO 
        title="Bangla Archive™ LLC | Bengali Media & Content"
        description="Preserving and promoting Bengali culture through digital media, documentation, and content creation."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-amber-900 via-orange-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(251,146,60,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <Archive className="w-4 h-4 text-orange-300" />
              <span className="text-sm text-slate-200">Bengali Media & Content</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Bangla Archive™ LLC
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
              Preserving Bengali heritage and culture through comprehensive digital media, historical documentation, and modern content creation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline" className="border-white/30 hover:bg-white/10 text-white">
                  Our Work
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
                  About Bangla Archive™
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  Bangla Archive™ LLC is dedicated to preserving and promoting Bengali culture, language, and heritage through modern digital media platforms.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  We create, curate, and distribute authentic Bengali content including historical documentation, cultural programming, educational materials, and entertainment.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  Our mission is to make Bengali culture accessible to global audiences while maintaining historical accuracy and cultural authenticity.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-orange-50 dark:bg-orange-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">10K+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Archive Items</div>
                </div>
                <div className="bg-amber-50 dark:bg-amber-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">500+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Video Productions</div>
                </div>
                <div className="bg-red-50 dark:bg-red-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-red-600 dark:text-red-400 mb-2">2M+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Global Viewers</div>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">50+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Countries Reached</div>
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
                What We Do
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Comprehensive Bengali media and content services.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <Archive className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Digital Archiving</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Digitization and preservation of historical Bengali documents, photos, and media.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-6">
                  <Film className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Video Production</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Professional video content creation including documentaries, cultural programs, and educational series.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-lg flex items-center justify-center mb-6">
                  <BookOpen className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Content Creation</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Original Bengali content across multiple formats: articles, podcasts, and multimedia projects.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Digital Distribution</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Global distribution of Bengali content through digital platforms and streaming services.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Community Projects</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Collaborative initiatives with Bengali communities worldwide to preserve and share cultural stories.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-6">
                  <Play className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Media Licensing</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Licensed Bengali media content for broadcasters, educational institutions, and cultural organizations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Our Cultural Impact
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-12">
              Connecting millions of people to Bengali culture and heritage through accessible, authentic content.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-8">
              <div>
                <div className="text-5xl font-bold text-orange-600 dark:text-orange-400 mb-2">200M+</div>
                <div className="text-slate-600 dark:text-slate-300">Total Views</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-amber-600 dark:text-amber-400 mb-2">150+</div>
                <div className="text-slate-600 dark:text-slate-300">Documentary Projects</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-red-600 dark:text-red-400 mb-2">30+</div>
                <div className="text-slate-600 dark:text-slate-300">Partner Organizations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Partner with Bangla Archive™
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              Collaborate on cultural projects, content licensing, or media distribution.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-orange-900 px-8">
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