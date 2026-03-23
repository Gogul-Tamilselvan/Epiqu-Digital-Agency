import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsConditions() {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions | EpiqU Digital Solutions</title>
      </Helmet>
      <div className="min-h-screen bg-[#0A0E0B] text-white">
        <Navbar />
        <main className="pt-40 pb-24 container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl lg:text-5xl font-display font-medium mb-8 bg-gradient-to-r from-white to-[#9CF08B] bg-clip-text text-transparent">
            Terms & Conditions
          </h1>
          
          <div className="space-y-8 text-zinc-400 leading-relaxed">
            <section>
              <h2 className="text-2xl font-display text-white mb-4">Acceptance of Terms</h2>
              <p>
                By using the EpiqU Digital Solutions platform, located at <strong>epiqu.com</strong>, you agree 
                to comply with and be bound by the following terms and conditions. These terms apply to all 
                visitors, users, and customers of our store and agency services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Digital License & Usage</h2>
              <p>
                When you purchase a digital product (template, video asset, or asset pack) from the EpiqU Store, 
                you are granted a non-exclusive, non-transferable license to use it for personal or professional 
                projects. You may not resell, redistribute, or use our digital assets for illegal activities.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-sm">
                <li>Usage for client projects is permitted.</li>
                <li>Public redistribution of raw assets is strictly prohibited.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Service Commitments</h2>
              <p>
                Professional services such as digital branding, SEO, or software development are completed according 
                to the specific scope of work (SOW) agreed upon during the project proposal. Any edits or modifications 
                outside of the original scope are subject to additional billable hours.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">User Accounts</h2>
              <p>
                If you create an account on our platform, you are responsible for maintaining the confidentiality 
                of your login credentials and for all activities that occur under your account. EpiqU reserves 
                the right to suspend accounts engaged in fraudulent or suspicious behavior.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Limitations of Liability</h2>
              <p>
                EpiqU Digital Solutions shall not be liable for any indirect, incidental, or consequential damages 
                resulting from the use of our website or services. While we take every precaution for data 
                integrity, users interact with our platform at their own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Modification of Terms</h2>
              <p>
                We reserve the right to update or modify these terms at any time without prior notice. Continued 
                use of our site after any such changes constitutes your acceptance of the new terms.
              </p>
            </section>

            <p className="pt-8 text-sm italic">Last updated: March 2026</p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
