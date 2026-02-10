import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, Heart, Users, Clock, Shield, Home, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function JatnoBrand() {
  return (
    <>
      <SEO 
        title="Jatno.org | Professional Caregiver Services"
        description="Compassionate, professional caregiver services for elderly care, disability support, and home healthcare."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-rose-900 via-pink-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(244,63,94,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <Heart className="w-4 h-4 text-rose-300" />
              <span className="text-sm text-slate-200">Professional Caregiver Services</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Jatno.org
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
              Compassionate, professional caregiver services providing quality care and support for your loved ones in the comfort of their homes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-rose-600 hover:bg-rose-700 text-white px-8">
                  Request Care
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

      {/* About Section */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                  About Jatno.org
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  Jatno.org is the healthcare and caregiver services division of InnoSoln Limited, dedicated to providing compassionate, professional care for individuals who need support.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  We specialize in elderly care, disability support, post-operative care, and companionship services delivered by trained, certified caregivers.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  Our mission is to enhance quality of life through personalized care that respects dignity, independence, and individual needs.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-rose-50 dark:bg-rose-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-rose-600 dark:text-rose-400 mb-2">2000+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Clients Served</div>
                </div>
                <div className="bg-pink-50 dark:bg-pink-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-pink-600 dark:text-pink-400 mb-2">150+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Trained Caregivers</div>
                </div>
                <div className="bg-red-50 dark:bg-red-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-red-600 dark:text-red-400 mb-2">24/7</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Care Available</div>
                </div>
                <div className="bg-orange-50 dark:bg-orange-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">98%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Family Satisfaction</div>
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
                Comprehensive care tailored to individual needs.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Elderly Care</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Comprehensive support for seniors including daily activities, medication management, and companionship.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Disability Support</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Specialized care for individuals with physical or cognitive disabilities, promoting independence.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Post-Operative Care</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Recovery support following surgery or medical procedures with skilled nursing assistance.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <Home className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Home Healthcare</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Medical care services delivered at home including vital monitoring and basic healthcare needs.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900 rounded-lg flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Companionship</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Social engagement and emotional support to combat loneliness and maintain mental wellbeing.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-6">
                  <Clock className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Respite Care</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Temporary relief for family caregivers with professional substitute care services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Why Choose Jatno.org
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-rose-600 dark:text-rose-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Certified Caregivers</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  All caregivers are professionally trained, certified, and background-checked.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Compassionate Care</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Dedicated to providing care with empathy, respect, and genuine concern.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Personalized Plans</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Care plans customized to meet individual needs and family preferences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-rose-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Request Professional Care Services
            </h2>
            <p className="text-xl text-rose-100 mb-8">
              Contact us to discuss your care needs and learn how Jatno.org can help.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-rose-900 px-8">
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