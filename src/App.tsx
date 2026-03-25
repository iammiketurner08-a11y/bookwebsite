/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage, LegalPage } from './components/SiteContent';

const PrivacyContent = () => (
  <>
    <p>Last Updated: March 25, 2026</p>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
      <p>We collect information you provide directly to us when you request a consultation, fill out a form, or communicate with us. This may include your name, email address, phone number, and details about your manuscript.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. How We Use Your Information</h2>
      <p>We use the information we collect to provide, maintain, and improve our services, to communicate with you about your project, and to send you technical notices and support messages. We do not sell your personal information to third parties.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. Data Security</h2>
      <p>We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access. However, no internet transmission is ever fully secure or error-free.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Your Choices</h2>
      <p>You may opt out of receiving promotional communications from us by following the instructions in those communications. If you opt out, we may still send you non-promotional emails, such as those about your ongoing projects.</p>
    </section>
  </>
);

const TermsContent = () => (
  <>
    <p>Last Updated: March 25, 2026</p>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Service Description</h2>
      <p>AuthorPath Services provides professional assistance for independent authors, including editing, design, and distribution setup. We are a service-based business and NOT a traditional publisher. We do not select manuscripts for publication based on commercial merit, and we do not take royalties from your sales.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Author Ownership</h2>
      <p>The Author retains 100% of the copyright and all intellectual property rights to their work. AuthorPath Services claims no ownership over any materials provided by the Author or the final files produced during the service period.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. No Guarantee of Success</h2>
      <p>While we provide professional-grade services to prepare your book for the market, we do not guarantee book sales, "bestseller" status, commercial success, or placement in physical bookstores. The commercial outcome of any book depends on market factors beyond our control.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Payment Terms</h2>
      <p>Fees for services are agreed upon in a signed Statement of Work. Payments are required according to the schedule defined in that agreement. We reserve the right to suspend work if payments are not made on time.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. Limitation of Liability</h2>
      <p>AuthorPath Services shall not be liable for any indirect, incidental, or consequential damages arising out of the use of our services.</p>
    </section>
  </>
);

const RefundContent = () => (
  <>
    <p>Last Updated: March 25, 2026</p>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. General Policy</h2>
      <p>Our goal is your complete satisfaction with our professional services. Because our services involve significant labor and creative work, our refund policy is structured based on the stage of the project.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Cancellation Before Work Begins</h2>
      <p>If you cancel your project before any work has commenced (editing, design, or consultation), you are eligible for a full refund of any deposits paid, minus a 5% administrative processing fee.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. Work in Progress</h2>
      <p>Once work has begun, refunds are handled on a pro-rata basis. You will be charged for the hours or milestones already completed. Creative work that has been delivered (such as cover concepts or edited chapters) is non-refundable.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Completed Services</h2>
      <p>Completed services are non-refundable. If you are dissatisfied with the quality of a completed service, we will work with you to make reasonable revisions according to the terms of your service agreement.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. No Guarantee Clause</h2>
      <p>Refunds will not be issued based on the commercial performance of the book (e.g., low sales) or failure to achieve specific rankings, as these outcomes are not within the scope of our professional services.</p>
    </section>
  </>
);

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy" element={<LegalPage title="Privacy Policy" content={<PrivacyContent />} />} />
        <Route path="/terms" element={<LegalPage title="Terms & Conditions" content={<TermsContent />} />} />
        <Route path="/refund" element={<LegalPage title="Refund Policy" content={<RefundContent />} />} />
      </Routes>
    </Router>
  );
}
