import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, Plane, MapPin, Compass, Globe, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TravelawayBrand() {
  return (
    <>
      <SEO 
        title="Travelaway.xyz | Travel & Tourism Services"
        description="Comprehensive travel planning, booking services, and tourism experiences for adventurers worldwide."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-cyan-900 via-blue-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <Plane className="w-4 h-4 text-cyan-300" />
              <span className="text-sm text-slate-200">Travel & Tourism Services</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Travelaway.xyz
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
              Your trusted partner for seamless travel planning, bookings, and unforgettable tourism experiences around the world.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-white px-8">
                  Plan Your Trip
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
                  About Travelaway.xyz
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  Travelaway.xyz is the travel and tourism division of InnoSoln Limited, providing comprehensive travel services to individuals and corporate clients worldwide.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                  We specialize in personalized travel planning, group tours, corporate travel management, and unique tourism experiences across global destinations.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  From flight bookings to complete vacation packages, we handle every aspect of your journey with professionalism and care.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-cyan-50 dark:bg-cyan-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">10K+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Happy Travelers</div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">150+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Destinations</div>
                </div>
                <div className="bg-teal-50 dark:bg-teal-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-teal-600 dark:text-teal-400 mb-2">500+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Tours Organized</div>
                </div>
                <div className="bg-sky-50 dark:bg-sky-950 p-6 rounded-xl">
                  <div className="text-4xl font-bold text-sky-600 dark:text-sky-400 mb-2">24/7</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Support Available</div>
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
                Complete travel solutions for every journey.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-6">
                  <Plane className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Flight Bookings</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Domestic and international flight reservations with competitive pricing and flexible options.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Hotel & Accommodation</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Wide selection of hotels, resorts, and vacation rentals to match your budget and preferences.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Tour Packages</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Curated travel packages including guided tours, activities, and local experiences.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-sky-100 dark:bg-sky-900 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-sky-600 dark:text-sky-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Group Travel</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Specialized services for group tours, family vacations, and corporate travel programs.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Visa Assistance</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Complete visa application support and documentation services for international travel.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Travel Planning</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Personalized itinerary planning and travel consultation for stress-free journeys.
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
                Why Choose Travelaway.xyz
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Compass className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Expert Guidance</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Experienced travel consultants to help plan your perfect journey.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Global Network</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Partnerships with airlines, hotels, and tour operators worldwide.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">24/7 Support</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Round-the-clock customer support throughout your travel journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cyan-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-cyan-100 mb-8">
              Contact us to plan your next adventure with expert guidance and support.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-cyan-900 px-8">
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