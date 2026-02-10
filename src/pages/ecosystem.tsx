import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, Code, FileText, Newspaper, GraduationCap, Plane, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const brands = [
  {
    name: "InnoSoln™",
    tagline: "IT & Automation Solutions",
    description: "Comprehensive IT services, automation solutions, and digital transformation for businesses of all sizes.",
    icon: Code,
    color: "blue",
    href: "/brands/innosoln"
  },
  {
    name: "BizzDoc™ Advisory",
    tagline: "Business & Documentation Services",
    description: "Professional business advisory, documentation services, and compliance support for enterprises.",
    icon: FileText,
    color: "green",
    href: "/brands/bizzdoc"
  },
  {
    name: "Bangla Archive™ LLC",
    tagline: "Digital Media & Content",
    description: "Digital content platform preserving and promoting Bangla language media and cultural content.",
    icon: Newspaper,
    color: "purple",
    href: "/brands/bangla-archive"
  },
  {
    name: "Bangla Affairs™ LLC",
    tagline: "Media & Publishing",
    description: "News, analysis, and publishing focused on Bangla-speaking communities and relevant affairs.",
    icon: Newspaper,
    color: "indigo",
    href: "/brands/bangla-affairs"
  },
  {
    name: "InnovaCarry™",
    tagline: "Training & Certification",
    description: "Professional training programs and industry-recognized certifications for skill development.",
    icon: GraduationCap,
    color: "orange",
    href: "/brands/innovacarry"
  },
  {
    name: "Travelaway.xyz",
    tagline: "Travel Services",
    description: "Travel planning, booking, and destination services for personal and business travel.",
    icon: Plane,
    color: "cyan",
    href: "/brands/travelaway"
  },
  {
    name: "Jatno.org",
    tagline: "Caregiver Services",
    description: "Professional caregiver matching and support services connecting families with qualified caregivers.",
    icon: Heart,
    color: "pink",
    href: "/brands/jatno"
  }
];

const colorClasses: Record<string, { bg: string; text: string; iconBg: string; border: string }> = {
  blue: { bg: "bg-blue-50 dark:bg-blue-950", text: "text-blue-600 dark:text-blue-400", iconBg: "bg-blue-100 dark:bg-blue-900", border: "border-blue-200 dark:border-blue-800" },
  green: { bg: "bg-green-50 dark:bg-green-950", text: "text-green-600 dark:text-green-400", iconBg: "bg-green-100 dark:bg-green-900", border: "border-green-200 dark:border-green-800" },
  purple: { bg: "bg-purple-50 dark:bg-purple-950", text: "text-purple-600 dark:text-purple-400", iconBg: "bg-purple-100 dark:bg-purple-900", border: "border-purple-200 dark:border-purple-800" },
  indigo: { bg: "bg-indigo-50 dark:bg-indigo-950", text: "text-indigo-600 dark:text-indigo-400", iconBg: "bg-indigo-100 dark:bg-indigo-900", border: "border-indigo-200 dark:border-indigo-800" },
  orange: { bg: "bg-orange-50 dark:bg-orange-950", text: "text-orange-600 dark:text-orange-400", iconBg: "bg-orange-100 dark:bg-orange-900", border: "border-orange-200 dark:border-orange-800" },
  cyan: { bg: "bg-cyan-50 dark:bg-cyan-950", text: "text-cyan-600 dark:text-cyan-400", iconBg: "bg-cyan-100 dark:bg-cyan-900", border: "border-cyan-200 dark:border-cyan-800" },
  pink: { bg: "bg-pink-50 dark:bg-pink-950", text: "text-pink-600 dark:text-pink-400", iconBg: "bg-pink-100 dark:bg-pink-900", border: "border-pink-200 dark:border-pink-800" }
};

export default function Ecosystem() {
  return (
    <>
      <SEO 
        title="Brand Ecosystem | InnoSoln Limited"
        description="Explore InnoSoln Limited's diverse portfolio of brands across IT, media, advisory, training, travel, and caregiver services."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(120,119,198,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our Brand Ecosystem
            </h1>
            <p className="text-xl sm:text-2xl text-slate-300 leading-relaxed">
              Seven specialized brands delivering excellence across multiple industries, each operating independently under the InnoSoln Limited corporate group.
            </p>
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {brands.map((brand, idx) => {
                const Icon = brand.icon;
                const colors = colorClasses[brand.color];
                
                return (
                  <Link key={idx} href={brand.href}>
                    <div className={`group h-full p-8 rounded-2xl border-2 ${colors.border} ${colors.bg} hover:shadow-xl transition-all duration-300 cursor-pointer`}>
                      <div className={`w-14 h-14 ${colors.iconBg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-7 h-7 ${colors.text}`} />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:underline">
                        {brand.name}
                      </h3>
                      
                      <p className={`text-sm font-semibold ${colors.text} mb-4`}>
                        {brand.tagline}
                      </p>
                      
                      <p className="text-slate-600 dark:text-slate-300 mb-6">
                        {brand.description}
                      </p>
                      
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white group-hover:gap-4 transition-all">
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Industry Focus */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Multi-Industry Presence
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Our brands operate across five key industry sectors.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Information Technology", count: "1 Brand" },
                { name: "Business Advisory", count: "1 Brand" },
                { name: "Media & Publishing", count: "2 Brands" },
                { name: "Training & Education", count: "1 Brand" },
                { name: "Travel Services", count: "1 Brand" },
                { name: "Healthcare Services", count: "1 Brand" }
              ].map((industry, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{industry.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{industry.count}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Interested in Partnering with Our Brands?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Connect with us to explore partnership opportunities across our ecosystem.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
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