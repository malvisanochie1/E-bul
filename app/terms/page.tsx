"use client";

import {config} from "@/constants";

const Page = () => {

  return (
    <section className="w-full relative flex items-center justify-center flex-col px-2 md:px-0 py-8 text-[#A8A8A8]">

      <div className="bg-gray-900- min-h-screen max-w-5xl py-8 px-4 sm:px-6 lg:px-8 text-gray-300">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl text-center font-bold text-gray-50 mb-6">Terms and Conditions</h1>

          <p className="text-gray-500 mb-4">
            Last updated: 01-Jan-2024
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
            <p className="text-gray-500">
              Welcome to {config.site_name}. These Terms and Conditions govern your use of our website and trading platform. By accessing or using our services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Use of Our Services</h2>
            <p className="text-gray-500">
              {config.site_name} provides a platform for trading financial instruments. You must be at least 18 years old and have the legal capacity to enter into contracts to use our services. By using our platform, you agree to comply with all applicable laws and regulations.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Account Registration</h2>
            <p className="text-gray-500">
              To use our trading services, you must create an account. You agree to provide accurate, current, and complete information during the registration process and to keep this information updated. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Trading Risks</h2>
            <p className="text-gray-500">
              Trading financial instruments involves significant risk. You acknowledge that you fully understand the risks involved and are solely responsible for any losses that may occur. {config.site_name} does not provide financial advice, and any decision to trade is made at your own discretion.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Prohibited Activities</h2>
            <p className="text-gray-500">
              You agree not to engage in any activities that are unlawful, fraudulent, or harmful to {config.site_name} or its users. This includes, but is not limited to:
            </p>
            <ul className="list-disc list-inside mt-4 text-gray-500">
              <li>Engaging in market manipulation or insider trading</li>
              <li>Using automated systems or software to interfere with our platform</li>
              <li>Attempting to gain unauthorized access to our systems</li>
              <li>Misrepresenting your identity or financial information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Termination of Services</h2>
            <p className="text-gray-500">
              {config.site_name} reserves the right to suspend or terminate your account and access to our services at our sole discretion, without notice, for conduct that we believe violates these Terms, is harmful to other users, or to our business interests.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-500">
              {config.site_name} shall not be liable for any direct, indirect, incidental, special, or consequential damages arising out of your use of our platform or your inability to use our platform. This includes, but is not limited to, loss of profits, trading losses, or damages resulting from errors, omissions, or delays in trading execution.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Governing Law</h2>
            <p className="text-gray-500">
              These Terms and Conditions are governed by and construed in accordance with the laws of [Your Jurisdiction]. You agree to submit to the exclusive jurisdiction of the courts of [Your Jurisdiction] for any disputes arising out of or relating to these Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Changes to These Terms</h2>
            <p className="text-gray-500">
              We may update our Terms and Conditions from time to time. We will notify you of any changes by posting the new Terms and Conditions on this page. You are advised to review these Terms periodically for any changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Contact Us</h2>
            <p className="text-gray-500">
              If you have any questions about these Terms and Conditions, please contact us:
            </p>
            <ul className="list-disc list-inside mt-4 text-gray-500">
              <li>By email: {config.email}</li>
            </ul>
          </section>
        </div>
      </div>

    </section>
  );
};

export default Page;
