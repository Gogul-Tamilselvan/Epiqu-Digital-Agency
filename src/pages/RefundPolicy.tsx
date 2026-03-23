import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RefundPolicy() {
  return (
    <>
      <Helmet>
        <title>Refund & Return Policy | EpiqU Digital Solutions</title>
      </Helmet>
      <div className="min-h-screen bg-[#0A0E0B] text-white">
        <Navbar />
        <main className="pt-40 pb-24 container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl lg:text-5xl font-display font-medium mb-8 bg-gradient-to-r from-white to-[#9CF08B] bg-clip-text text-transparent">
            Refund & Return Policy
          </h1>
          
          <div className="space-y-8 text-zinc-400 leading-relaxed">
            <section>
              <h2 className="text-2xl font-display text-white mb-4">Digital Products & Services</h2>
              <p>
                At EpiqU Digital Solutions, we specialize in digital products, creative assets, and professional services.
                Due to the nature of digital downloads (immediate access and possession of files), 
                <strong> all sales of digital products are final and non-refundable</strong> once the download link has been sent or accessed.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Exceptions for Refunds</h2>
              <p>Refunds may be considered under the following limited circumstances:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Double payments for the same product due to a technical error.</li>
                <li>Digital file is proven to be corrupted or significantly different from the product description (and cannot be fixed by our support team).</li>
                <li>Service-based projects that have not yet reached the "Actioned" or "Resource Allocation" phase.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">Service Retainers & Custom Work</h2>
              <p>
                For custom digital marketing, video production, or development services, 
                any advanced deposits or milestone payments represent time and resources already committed. 
                Refunds for active custom projects are calculated based on the work already completed up to the date of cancellation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-white mb-4">How to Request a Refund</h2>
              <p>
                To request a review of your purchase, please email us at <strong>support@epiqu.com</strong> with your Order ID 
                and a detailed reason for the request. Our legal and billing team will review all requests within 5-7 business days.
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
