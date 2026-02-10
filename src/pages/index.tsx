import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowRight, Building2, Globe2, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <SEO 
        title="InnoSoln Limited | Corporate Group & Multi-Brand Ecosystem"
        description="InnoSoln Limited is a parent company managing a diverse portfolio of innovative brands across IT, media, advisory, and training sectors."
      />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),transparent)]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-slate-300">Multi-Brand Corporate Ecosystem</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
              InnoSoln Limited
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-300 mb-8 leading-relaxed">
              A parent company building and managing innovative brands across technology, media, advisory, and education sectors.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/ecosystem">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                  Explore Our Brands
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-white px-8 py-6 text-lg">
                  About InnoSoln
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
                Built on Trust & Innovation
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                InnoSoln Limited operates with institutional excellence and strategic vision.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building2 className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Multi-Brand Portfolio</h3>
                <p className="text-slate-600">
                  Managing diverse brands across IT, media, advisory, and training industries.
                </p>
              </div>
              
              <div className="text-center p-8 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Global Standards</h3>
                <p className="text-slate-600">
                  Operating with international best practices and compliance frameworks.
                </p>
              </div>
              
              <div className="text-center p-8 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Institutional Trust</h3>
                <p className="text-slate-600">
                  Building long-term value through transparent governance and ethical practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Ecosystem Preview */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
                Our Brand Ecosystem
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Seven specialized brands delivering excellence across multiple industries.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "InnoSoln™", sector: "IT & Automation", color: "blue" },
                { name: "BizzDoc™ Advisory", sector: "Business & Documentation", color: "green" },
                { name: "Bangla Archive™", sector: "Media & Content", color: "purple" },
                { name: "Bangla Affairs™", sector: "Media & Publishing", color: "indigo" },
                { name: "InnovaCarry™", sector: "Training & Certification", color: "orange" },
                { name: "Travelaway.xyz", sector: "Travel Services", color: "cyan" },
                { name: "Jatno.org", sector: "Caregiver Services", color: "pink" }
              ].map((brand, idx) => (
                <div 
                  key={idx}
                  className="p-6 bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all"
                >
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{brand.name}</h3>
                  <p className="text-slate-600 text-sm">{brand.sector}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link href="/ecosystem">
                <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white px-8">
                  View All Brands
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Partner with InnoSoln Limited?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Connect with our team to explore partnership opportunities and business inquiries.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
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