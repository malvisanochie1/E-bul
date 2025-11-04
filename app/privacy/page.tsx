"use client";

import {config} from "@/constants";

const Page = () => {

  return (
    <section className="w-full relative flex items-center justify-center flex-col px-2 md:px-0 py-8 text-[#A8A8A8]">

      <div className="bg-gray-900- min-h-screen max-w-5xl py-8 px-4 sm:px-6 lg:px-8 text-gray-300">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl text-center font-bold text-gray-50 mb-6">Privacy Policy</h1>

          <p className="text-gray-500 mb-4">
            Last updated: 10-Jan-2024
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
            <p className="text-gray-500">
              Welcome to { config.site_name }. We respect your privacy and are committed to protecting the personal information you share with us. This privacy policy explains how we collect, use, and safeguard your information when you visit our website or use our trading platform.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
            <p className="text-gray-500">
              We collect both personal and non-personal information from you to provide and improve our services. This includes:
            </p>
            <ul className="list-disc list-inside mt-4 text-gray-500">
              <li>Personal identification information (Name, email address, phone number, etc.)</li>
              <li>Financial information necessary for trading (Bank account details, trading history, etc.)</li>
              <li>Log data (IP address, browser type, pages visited, etc.)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-500">
              We use the information we collect in the following ways:
            </p>
            <ul className="list-disc list-inside mt-4 text-gray-500">
              <li>To provide, operate, and maintain our trading platform</li>
              <li>To improve and personalize your trading experience</li>
              <li>To understand and analyze how you use our platform</li>
              <li>To develop new trading tools, products, and services</li>
              <li>To communicate with you regarding your trades, accounts, or provide customer support</li>
              <li>To process your transactions and manage your account</li>
              <li>To ensure compliance with financial regulations and prevent fraud</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Sharing Your Information</h2>
            <p className="text-gray-500">
              We do not share your personal information with third parties except in the following cases:
            </p>
            <ul className="list-disc list-inside mt-4 text-gray-500">
              <li>With your consent</li>
              <li>For external processing (e.g., service providers)</li>
              <li>For legal reasons (e.g., complying with financial regulations and laws)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Security of Your Information</h2>
            <p className="text-gray-500">
              We use administrative, technical, and physical security measures to help protect your personal and financial information. However, no method of transmission over the Internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Your Privacy Rights</h2>
            <p className="text-gray-500">
              Depending on your location, you may have the right to access, update, or delete the personal information we hold about you. To exercise these rights, please contact us at { config.email}.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Changes to This Privacy Policy</h2>
            <p className="text-gray-500">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Contact Us</h2>
            <p className="text-gray-500">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul className="list-disc list-inside mt-4 text-gray-500">
              <li>By email: { config.email }</li>
              {/*<li>By visiting this page on our website: [Your Website Contact Page]</li>*/}
              {/*<li>By phone number: [Your Phone Number]</li>*/}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
};

export default Page;
