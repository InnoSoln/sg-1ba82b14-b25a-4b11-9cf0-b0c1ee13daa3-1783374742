import { SEO } from "@/components/SEO";
import { Shield, Users, TrendingUp, FileText, Globe, Handshake } from "lucide-react";

const services = [
  {
    icon: Shield,
    title: "Corporate Governance",
    description: "Institutional governance frameworks, compliance management, and risk assessment across all brands.",
    features: [
      "Group-level compliance oversight",
      "Risk management frameworks",
      "Corporate governance standards",
      "Regulatory compliance support"
    ]
  },
  {
    icon: Users,
    title: "Brand Management",
    description: "Strategic brand development, positioning, and management for each subsidiary brand.",
    features: [
      "Brand strategy development",
      "Market positioning",
      "Brand identity management",
      "Cross-brand coordination"
    ]
  },
  {
    icon: TrendingUp,
    title: "Strategic Planning",
    description: "Long-term strategic planning, market analysis, and growth strategies for the corporate group.",
    features: [
      "Market research & analysis",
      "Growth strategy development",
      "Investment planning",
      "Performance monitoring"
    ]
  },
  {
    icon: FileText,
    title: "Legal & Documentation",
    description: "Centralized legal support, contract management, and documentation services for all brands.",
    features: [
      "Contract review & management",
      "Legal compliance documentation",
      "Intellectual property protection",
      "Corporate legal support"
    ]
  },
  {
    icon: Globe,
    title: "Market Expansion",
    description: "Support for brand expansion into new markets and territories with strategic guidance.",
    features: [
      "Market entry strategies",
      "International expansion support",
      "Partnership development",
      "Distribution network planning"
    ]
  },
  {
    icon: Handshake,
    title: "Partnership Development",
    description: "Facilitating strategic partnerships and collaborations across the brand ecosystem.",
    features: [
      "Partnership identification",
      "Negotiation support",
      "Collaboration frameworks",
      "Joint venture management"
    ]
  }
];

export default function Services() {
  return (
    <>
      <SEO 
        title="Group Services | InnoSoln Limited"
        description="Corporate-level services provided by InnoSoln Limited to support and manage our portfolio of brands."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,119,198,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Corporate Group Services
            </h1>
            <p className="text-xl sm:text-2xl text-slate-300 leading-relaxed">
              Centralized services and support systems that enable our brands to operate efficiently and scale effectively.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-600 dark:text-slate-300 mb-6">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIdx) => (
                        <li key={featureIdx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Shared Resources */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Shared Resources & Infrastructure
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Common resources available to all brands within the InnoSoln ecosystem.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Technology Infrastructure
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">Shared cloud infrastructure and hosting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">Centralized security and compliance tools</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">Group-wide communication platforms</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">Data analytics and business intelligence</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Business Support
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">Financial management and accounting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">Human resources support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">Marketing and brand development</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">Administrative and operational support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 p-10 rounded-2xl border border-blue-200 dark:border-blue-800">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                Why This Approach Works
              </h2>
              <div className="space-y-4 text-slate-700 dark:text-slate-200">
                <p>
                  By centralizing core corporate functions while maintaining brand independence, InnoSoln Limited enables each brand to focus on its core competencies and market differentiation.
                </p>
                <p>
                  This structure reduces operational overhead, ensures consistent quality standards, and provides strategic coordination while preserving the entrepreneurial agility that makes each brand successful in its market.
                </p>
                <p>
                  Our brands benefit from shared resources, institutional credibility, and strategic guidance while maintaining the flexibility to respond quickly to market opportunities and customer needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}