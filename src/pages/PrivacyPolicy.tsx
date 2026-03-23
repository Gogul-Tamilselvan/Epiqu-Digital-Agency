import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | EpiqU Digital Solutions</title>
      </Helmet>
      <div className="min-h-screen bg-[#0A0E0B] text-white">
        <Navbar />
        <main className="pt-40 pb-24 container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl lg:text-5xl font-display font-medium mb-8 bg-gradient-to-r from-white to-[#9CF08B] bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          
          <div className="space-y-8 text-zinc-400 leading-relaxed">
            <section>
              <h2 className="text-2xl font-display text-white mb-4">How We Collect Your Information</h2>
              <p>
                At EpiqU Digital Solutions, we respect your privacy. We collect data provided directly by you when you create an account,
                process a payment via Razorpay, or sign up for our digital marketing subscriptions. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Email address (for communication and delivery of products).</li>
                <li>Full Name (for billing and personalization).</li>
                <li>Transaction details (processed securely via encrypted payment gateways).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Use of Cookies & Tracking</h2>
              <p>
                To provide the best user experience, we use browser cookies to maintain Your Cart, recognize your session,
                and improve your browsing performance. We also use analytics tools to monitor traffic and site performance.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Data Security & Storage (Firebase & Razorpay)</h2>
              <p>
                We use industry-standard platforms for data security. Your user data is stored securely in Firebase (Google Cloud),
                and all financial information is processed and encrypted by <strong>Razorpay</strong>. We never store credit card 
                or banking information on our private servers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Sharing Your Information</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We only share your data with 
                essential service providers (like Email providers) required to complete your delivery and maintain our site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Your Rights</h2>
              <p>
                You have the right to request access to the data we hold about you or request its deletion. 
                Please contact our privacy officer at <strong>privacy@epiqu.com</strong> for any such requests.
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
