import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronDown, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  ShieldCheck, 
  UserCheck, 
  Layout, 
  PenTool, 
  Palette, 
  Globe, 
  BarChart3,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <Link to="/" className="flex items-center gap-2">
          <BookOpen className="w-8 h-8 text-indigo-600" />
          <span className="text-xl font-bold text-slate-900 tracking-tight">AuthorPath</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Services</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">How It Works</a>
          <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
          <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">FAQ</a>
          <a href="#contact" className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm">
            Free Consultation
          </a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 bg-gradient-to-b from-indigo-50/50 to-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-100 rounded-full">
          Professional Self-Publishing Support
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
          Professional Assistance for Your <br className="hidden md:block" />
          <span className="text-indigo-600">Self-Publishing</span> Journey
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
          We provide the expert editing, design, and distribution support you need to bring your book to life. 
          A transparent, paid service model designed for independent authors who want professional results.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contact" className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2">
            Get a Free Consultation <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#services" className="w-full sm:w-auto bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-all">
            View Our Services
          </a>
        </div>
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-sm font-medium">100% Rights Retention</span>
          </div>
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5" />
            <span className="text-sm font-medium">Expert Human Support</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            <span className="text-sm font-medium">Global Distribution Setup</span>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const HowItWorks = () => {
  const steps = [
    {
      title: "Manuscript Review",
      desc: "Our team performs an initial assessment of your manuscript to determine the level of editing and formatting required.",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      title: "Editing & Formatting",
      desc: "Professional editors refine your prose while our formatting experts prepare your interior for print and digital platforms.",
      icon: <PenTool className="w-6 h-6" />
    },
    {
      title: "Cover Design",
      desc: "Work with professional designers to create a high-impact cover that meets industry standards and attracts readers.",
      icon: <Palette className="w-6 h-6" />
    },
    {
      title: "Distribution Setup",
      desc: "We assist you in setting up your accounts on major platforms, ensuring your metadata and files are correctly configured.",
      icon: <Globe className="w-6 h-6" />
    },
    {
      title: "Marketing Guidance",
      desc: "Receive a personalized roadmap for promoting your book, including launch strategies and visibility tips.",
      icon: <BarChart3 className="w-6 h-6" />
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How We Assist You</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Our process is designed to provide professional assistance at every stage, 
            ensuring you maintain full control and ownership of your work.
          </p>
        </div>
        <div className="grid md:grid-cols-5 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="mb-6 w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                {step.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-full w-full border-t border-dashed border-slate-200 -z-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Editing & Proofreading",
      desc: "Comprehensive developmental editing, copyediting, and final proofreading to ensure your manuscript is polished and professional.",
      features: ["Grammar & Syntax", "Story Arc Analysis", "Clarity & Flow"]
    },
    {
      title: "Professional Cover Design",
      desc: "Custom cover design tailored to your genre, ensuring your book stands out on digital and physical shelves.",
      features: ["Custom Artwork", "Typography Design", "Print-Ready Files"]
    },
    {
      title: "Interior Formatting",
      desc: "Expert layout for both E-book (EPUB) and Print (PDF) formats, adhering to industry standards for readability.",
      features: ["E-book Optimization", "Print Layout", "Chapter Styling"]
    },
    {
      title: "Distribution Assistance",
      desc: "We help you navigate the technical setup on platforms like Amazon KDP and IngramSpark for global reach.",
      features: ["Account Setup Support", "Metadata Optimization", "ISBN Guidance"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Professional Services</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Select the specific assistance you need or choose a comprehensive package. 
            All services are provided on a flat-fee basis with no royalties taken.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-xl transition-all">
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
              <ul className="space-y-3">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2 text-sm text-slate-500">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => (
  <section id="pricing" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Transparent Service Pricing</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          We believe in clear, upfront pricing. Our fees are based on the scope of work required for your specific project.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="border border-slate-200 p-8 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Essential Assistance</h3>
          <p className="text-sm text-slate-500 mb-6">Perfect for authors who need basic formatting and cover support.</p>
          <div className="text-3xl font-bold text-slate-900 mb-6">Starting at $999</div>
          <ul className="space-y-4 mb-8 flex-grow">
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              Standard Interior Formatting
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              Template-Based Cover Design
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              Distribution Account Setup
            </li>
          </ul>
          <a href="#contact" className="w-full py-3 text-center border border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition-colors">Request Quote</a>
        </div>
        <div className="bg-slate-900 p-8 rounded-2xl flex flex-col transform md:scale-105 shadow-2xl">
          <div className="bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">Most Popular</div>
          <h3 className="text-lg font-bold text-white mb-2">Professional Support</h3>
          <p className="text-sm text-slate-400 mb-6">Comprehensive assistance for authors seeking a high-quality market entry.</p>
          <div className="text-3xl font-bold text-white mb-6">Starting at $2,499</div>
          <ul className="space-y-4 mb-8 flex-grow">
            <li className="flex items-start gap-2 text-sm text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
              Full Copyediting Service
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
              Custom Professional Cover Design
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
              Multi-Platform Distribution Setup
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
              Marketing Strategy Roadmap
            </li>
          </ul>
          <a href="#contact" className="w-full py-3 text-center bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors">Request Quote</a>
        </div>
        <div className="border border-slate-200 p-8 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Custom Project</h3>
          <p className="text-sm text-slate-500 mb-6">Tailored assistance for complex manuscripts or specific needs.</p>
          <div className="text-3xl font-bold text-slate-900 mb-6">Custom Quote</div>
          <ul className="space-y-4 mb-8 flex-grow">
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              Developmental Editing
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              Advanced Marketing Support
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              Specialized Formatting
            </li>
          </ul>
          <a href="#contact" className="w-full py-3 text-center border border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition-colors">Contact Us</a>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-slate-400 max-w-2xl mx-auto">
        Disclaimer: Pricing varies based on manuscript length, complexity, and specific service requirements. 
        All fees are for professional services rendered and do not guarantee book sales or commercial success.
      </p>
    </div>
  </section>
);

const Transparency = () => (
  <section className="py-20 bg-indigo-600 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Commitment to Transparency</h2>
          <p className="text-indigo-100 mb-8 leading-relaxed">
            We are a service-based business, not a traditional publisher. This means you pay for professional expertise, 
            and in return, you retain 100% of your rights and 100% of your royalties.
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="bg-white/10 p-2 rounded-lg h-fit">
                <CheckCircle2 className="w-5 h-5 text-indigo-200" />
              </div>
              <div>
                <h4 className="font-bold">Author Retains All Rights</h4>
                <p className="text-sm text-indigo-100">You own your copyright and files at all times.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/10 p-2 rounded-lg h-fit">
                <CheckCircle2 className="w-5 h-5 text-indigo-200" />
              </div>
              <div>
                <h4 className="font-bold">No Royalty Sharing</h4>
                <p className="text-sm text-indigo-100">Every cent you earn from sales goes directly to you.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/10 p-2 rounded-lg h-fit">
                <CheckCircle2 className="w-5 h-5 text-indigo-200" />
              </div>
              <div>
                <h4 className="font-bold">Clear Service Scope</h4>
                <p className="text-sm text-indigo-100">No hidden fees. You know exactly what you're paying for.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl text-slate-900 shadow-2xl">
          <h3 className="text-xl font-bold mb-4">Realistic Expectations</h3>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            Self-publishing is a rewarding journey, but it requires effort. While we provide the professional tools and assistance, 
            we do not guarantee:
          </p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-center gap-2 text-sm text-slate-500 italic">
              <X className="w-4 h-4 text-red-400" /> "Bestseller" status or specific sales numbers
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-500 italic">
              <X className="w-4 h-4 text-red-400" /> Guaranteed placement in physical bookstores
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-500 italic">
              <X className="w-4 h-4 text-red-400" /> Traditional publishing selection or "acceptance"
            </li>
          </ul>
          <p className="text-xs text-slate-400 border-t pt-4">
            Our goal is to give your book the best possible professional foundation for you to build upon.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Is AuthorPath a traditional publisher?",
      a: "No. We are a paid service provider that assists independent authors with the technical and creative aspects of self-publishing. We do not select manuscripts based on commercial potential, nor do we take any percentage of your royalties."
    },
    {
      q: "Do you guarantee book sales or bestseller status?",
      a: "No. We provide professional services to ensure your book meets industry standards for quality. Success in the market depends on many factors, including genre demand and your own marketing efforts. We do not make any guarantees regarding sales or rankings."
    },
    {
      q: "Are there upfront costs for your services?",
      a: "Yes. As a service-based business, we charge professional fees for the work our editors, designers, and specialists perform. These costs are discussed and agreed upon upfront before any work begins."
    },
    {
      q: "Where will my book be published?",
      a: "We assist you in distributing your book through major platforms such as Amazon KDP, IngramSpark, and Apple Books. You maintain full control over these accounts and can choose exactly where your book is available."
    },
    {
      q: "Do I retain the rights to my book?",
      a: "Absolutely. You retain 100% of your copyright and all rights to your work. Our service agreement explicitly states that we have no ownership stake in your intellectual property."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-600">Clear answers to help you make an informed decision.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-900">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Start Your Journey Today</h2>
            <p className="text-slate-600 mb-10 leading-relaxed">
              Ready to take the next step? Fill out the form to schedule a free, no-obligation consultation with one of our publishing specialists.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Us</div>
                  <div className="text-slate-900 font-medium">hello@authorpathservices.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Call Us</div>
                  <div className="text-slate-900 font-medium">+1 (555) 123-4567</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Office</div>
                  <div className="text-slate-900 font-medium">123 Author Way, Suite 400, Austin, TX</div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Thank You!</h3>
                <p className="text-slate-600">Your request has been received. A specialist will contact you within 24 business hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email Address</label>
                    <input required type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                  <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="(555) 000-0000" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Manuscript Stage</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white">
                    <option>Still Writing</option>
                    <option>First Draft Complete</option>
                    <option>Edited & Ready</option>
                    <option>Previously Published</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Message (Optional)</label>
                  <textarea className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-32" placeholder="Tell us about your book..."></textarea>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-lg font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                  Request Free Consultation
                </button>
                <p className="text-[10px] text-slate-400 text-center mt-4">
                  By submitting this form, you agree to our Privacy Policy. We will only use your information to contact you regarding our services. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <div className="flex items-center gap-2 text-white mb-6">
            <BookOpen className="w-6 h-6 text-indigo-500" />
            <span className="text-xl font-bold tracking-tight">AuthorPath Services</span>
          </div>
          <p className="text-sm leading-relaxed max-w-sm mb-6">
            AuthorPath is a professional service provider dedicated to helping independent authors navigate the self-publishing landscape with expert editing, design, and distribution support.
          </p>
          <div className="text-xs text-slate-500">
            © 2026 AuthorPath Services LLC. All rights reserved.
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Services</a></li>
            <li><a href="#how-it-works" className="hover:text-indigo-400 transition-colors">How It Works</a></li>
            <li><a href="#pricing" className="hover:text-indigo-400 transition-colors">Pricing</a></li>
            <li><a href="#faq" className="hover:text-indigo-400 transition-colors">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/privacy" className="hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-indigo-400 transition-colors">Terms & Conditions</Link></li>
            <li><Link to="/refund" className="hover:text-indigo-400 transition-colors">Refund Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 text-[10px] text-slate-500 leading-relaxed">
        AuthorPath Services is an independent service provider. We are not affiliated with, endorsed by, or a partner of Amazon.com, Inc., Kindle Direct Publishing, Apple Inc., Barnes & Noble, or any other publishing platform. All trademarks are the property of their respective owners. We provide assistance with distribution on these platforms but do not represent them. Our services are provided on a paid basis and do not guarantee commercial success or specific sales outcomes.
      </div>
    </div>
  </footer>
);

// --- Page Components ---

export const LandingPage = () => (
  <div className="min-h-screen bg-white font-sans text-slate-900">
    <Navbar />
    <Hero />
    <HowItWorks />
    <Services />
    <Transparency />
    <Pricing />
    <FAQ />
    <ContactForm />
    <Footer />
  </div>
);

export const LegalPage = ({ title, content }: { title: string, content: React.ReactNode }) => (
  <div className="min-h-screen bg-white font-sans text-slate-900">
    <Navbar />
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 font-bold mb-8 hover:gap-3 transition-all">
        <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
      </Link>
      <h1 className="text-4xl font-extrabold text-slate-900 mb-10 tracking-tight">{title}</h1>
      <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
        {content}
      </div>
    </div>
    <Footer />
  </div>
);
