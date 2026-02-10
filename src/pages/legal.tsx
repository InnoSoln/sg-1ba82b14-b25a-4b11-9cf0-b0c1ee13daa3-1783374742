import { SEO } from "@/components/SEO";
import { Shield, FileText, Lock, Scale } from "lucide-react";

export default function Legal() {
  return (
    <>
      <SEO 
        title="Legal & Compliance | InnoSoln Limited"
        description="Legal information, compliance frameworks, and corporate governance policies for InnoSoln Limited."
      />
      
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Legal & Compliance
            </h1>
            <p className="text-xl sm:text-2xl text-slate-300 leading-relaxed">
              Corporate governance, legal policies, and compliance frameworks for InnoSoln Limited and its portfolio brands.
            </p>
          </div>
        </div>
      </section>

      {/* Company Information */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
              Company Information
            </h2>
            
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">Legal Name</h3>
                  <p className="text-lg text-slate-900 dark:text-white">InnoSoln Limited</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">Company Type</h3>
                  <p className="text-lg text-slate-900 dark:text-white">Limited Liability Company (LLC)</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">Established</h3>
                  <p className="text-lg text-slate-900 dark:text-white">2026</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">Founder & CEO</h3>
                  <p className="text-lg text-slate-900 dark:text-white">Akash Islam</p>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  InnoSoln Limited operates as a parent company managing a portfolio of specialized brands. Each subsidiary brand operates independently while adhering to group-wide governance and compliance standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Framework */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                Compliance Framework
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Our commitment to ethical business practices and regulatory compliance.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Corporate Governance
                </h3>
                <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Structured board oversight and decision-making processes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Clear separation of parent company and subsidiary operations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Regular compliance audits and reviews</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-6">
                  <Scale className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Regulatory Compliance
                </h3>
                <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Adherence to applicable business and industry regulations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Data protection and privacy compliance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Financial reporting and tax compliance</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-6">
                  <Lock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Data Protection
                </h3>
                <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Secure handling of customer and partner information</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Industry-standard security protocols</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Regular security assessments and updates</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Ethical Standards
                </h3>
                <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Commitment to honest and transparent business practices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Fair treatment of employees, partners, and customers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Zero tolerance for fraud or deceptive practices</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Policy */}
      <section id="privacy" className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
              Privacy Policy
            </h2>
            
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                <strong>Last Updated:</strong> February 2026
              </p>
              
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                InnoSoln Limited and its subsidiary brands are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Information Collection</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                We collect information you provide directly through contact forms, inquiries, and business communications. This may include your name, email address, company information, and message content.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Use of Information</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Information collected is used to respond to inquiries, facilitate business communications, and improve our services. We do not sell or share your personal information with third parties for marketing purposes.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Data Security</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                We implement industry-standard security measures to protect your information from unauthorized access, disclosure, or alteration.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Contact</h3>
              <p className="text-slate-600 dark:text-slate-300">
                For privacy-related questions or requests, please contact us at contact@innosoln.com.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms of Service */}
      <section id="terms" className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
              Terms of Service
            </h2>
            
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                <strong>Last Updated:</strong> February 2026
              </p>
              
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                By accessing and using this website, you accept and agree to be bound by the terms and conditions of this agreement.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Use of Website</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                This website provides information about InnoSoln Limited and its portfolio brands. Content is for informational purposes and does not constitute legal, financial, or professional advice.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Intellectual Property</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                All content, trademarks, and brand names displayed on this website are the property of InnoSoln Limited or its respective subsidiary brands. Unauthorized use is prohibited.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Limitation of Liability</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                InnoSoln Limited makes no warranties about the completeness, reliability, or accuracy of this information. Any action you take based on the information on this website is at your own risk.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Changes to Terms</h3>
              <p className="text-slate-600 dark:text-slate-300">
                We reserve the right to modify these terms at any time. Continued use of the website after changes constitutes acceptance of the modified terms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}