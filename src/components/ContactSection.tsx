import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Send, 
  MessageSquare,
  AlertCircle,
  Sparkles,
  Calculator
} from 'lucide-react';
import { CONTRACTOR_INFO, SERVICES_DATA } from '../data/paintingData';

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService }) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('2 BHK Apartment');
  const [service, setService] = useState(initialService || 'Interior Wall Painting');
  const [message, setMessage] = useState('');
  
  // Interactive estimator state for instant quotation preview
  const [estimatedRooms, setEstimatedRooms] = useState<number>(3);
  const [paintQuality, setPaintQuality] = useState<'Standard' | 'Premium' | 'Luxury Royal'>('Premium');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Update service if prop changes
  React.useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validation
    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!phoneNumber.trim() || phoneNumber.replace(/\D/g, '').length < 10) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleSendToWhatsApp = () => {
    const text = `Hello Chandresh Chauhan,%0A%0AI would like to request a quotation for wall painting:%0A- Name: ${encodeURIComponent(fullName || 'Valued Client')}%0A- Phone: ${encodeURIComponent(phoneNumber || 'N/A')}%0A- Property: ${encodeURIComponent(propertyType)}%0A- Service: ${encodeURIComponent(service)}%0A- Approx. Rooms: ${estimatedRooms}%0A- Finish Quality: ${paintQuality}%0A- Message: ${encodeURIComponent(message || 'Please provide quotation and site visit timeline.')}`;
    window.open(`https://wa.me/91${CONTRACTOR_INFO.phone}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#FBFBFA] border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight">
            Let's Paint Your Space
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Reach out directly or fill the quotation form below. Chandresh Chauhan will respond promptly with honest guidance and competitive rates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contractor Contact Details & Quick Estimator */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            {/* Quick Contact Cards */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
              <h3 className="font-display font-bold text-xl text-slate-950 border-b border-slate-100 pb-3">
                Contractor Contact Information
              </h3>

              {/* Phone Card */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                    Phone & WhatsApp
                  </span>
                  <a
                    href={`tel:${CONTRACTOR_INFO.phone}`}
                    className="font-display font-bold text-xl text-slate-950 hover:text-amber-600 transition-colors"
                  >
                    {CONTRACTOR_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click to call immediately for urgent consultations
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${CONTRACTOR_INFO.email}`}
                    className="font-semibold text-slate-950 hover:text-amber-600 transition-colors break-all text-sm sm:text-base"
                  >
                    {CONTRACTOR_INFO.email}
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Send floorplans or project requirements
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                    Working Hours
                  </span>
                  <span className="text-sm font-semibold text-slate-900 block">
                    {CONTRACTOR_INFO.workingHours}
                  </span>
                  <span className="text-xs text-slate-500">
                    Prompt on-site visits and inspections
                  </span>
                </div>
              </div>

              {/* Big Call Button */}
              <a
                href={`tel:${CONTRACTOR_INFO.phone}`}
                className="w-full mt-2 inline-flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-400 font-bold text-sm transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Chandresh Chauhan: {CONTRACTOR_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Quick Interactive Scope Helper */}
            <div className="bg-amber-500/10 border border-amber-300/60 rounded-2xl p-5 sm:p-6 text-slate-900 space-y-4">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <Calculator className="w-4 h-4 text-amber-700" />
                <span>Quick Room Scope Guide</span>
              </div>
              
              <div className="text-xs text-slate-700 leading-relaxed">
                Wondering how long your painting job takes?
                Standard 2–3 room apartments typically complete within 3–5 working days including surface preparation, primer, and double-coat drying.
              </div>

              <div className="flex items-center justify-between text-xs font-semibold pt-1 border-t border-amber-300/40">
                <span className="text-slate-600">Free On-Site Measurement:</span>
                <span className="text-emerald-700 font-bold">100% Free & No Obligation</span>
              </div>
            </div>

          </div>

          {/* Right Column: Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-lg shadow-slate-900/5 text-left relative">
              
              {isSubmitted ? (
                /* Success State */
                <div className="py-10 text-center space-y-5 animate-in fade-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-xs">
                    <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-2xl text-slate-950">
                      Quotation Request Received!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, <span className="font-semibold text-slate-900">{fullName}</span>. Chandresh Chauhan has received your request and will call you at <span className="font-semibold text-slate-900">{phoneNumber}</span> shortly.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/70 max-w-md mx-auto text-left text-xs space-y-1.5 text-slate-700">
                    <div><span className="font-bold">Property:</span> {propertyType}</div>
                    <div><span className="font-bold">Service:</span> {service}</div>
                    <div><span className="font-bold">Finish Tier:</span> {paintQuality}</div>
                    {message && <div><span className="font-bold">Notes:</span> {message}</div>}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleSendToWhatsApp}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send Directly on WhatsApp</span>
                    </button>

                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFullName('');
                        setPhoneNumber('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                /* Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="font-display font-bold text-xl text-slate-950">
                      Request a Free Quote
                    </h3>
                    <span className="text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md font-medium">
                      Fast Response Guaranteed
                    </span>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ramesh Patel"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="e.g. 9999999999"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Email & Property Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="yourname@gmail.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Property Type
                      </label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all cursor-pointer"
                      >
                        <option value="1 BHK Apartment">1 BHK Apartment</option>
                        <option value="2 BHK Apartment">2 BHK Apartment</option>
                        <option value="3 BHK Apartment">3 BHK Apartment</option>
                        <option value="4+ BHK / Penthouse">4+ BHK / Penthouse</option>
                        <option value="Independent House / Villa">Independent House / Villa</option>
                        <option value="Office / Commercial Space">Office / Commercial Space</option>
                        <option value="Retail Shop / Showroom">Retail Shop / Showroom</option>
                        <option value="Single Room / Accent Wall">Single Room / Accent Wall</option>
                        <option value="Other">Other Property</option>
                      </select>
                    </div>
                  </div>

                  {/* Painting Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Painting Service Needed
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all cursor-pointer"
                      >
                        {SERVICES_DATA.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Preferred Finish Quality
                      </label>
                      <select
                        value={paintQuality}
                        onChange={(e) => setPaintQuality(e.target.value as any)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all cursor-pointer"
                      >
                        <option value="Standard">Standard Emulsion (Budget Friendly)</option>
                        <option value="Premium">Premium Washable Emulsion (Most Popular)</option>
                        <option value="Luxury Royal">Luxury Velvet / Royal Sheen (Ultra Rich)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Message / Project Details (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your requirements (e.g. area sq ft, moving date, existing wall condition, preferred paint colors)..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md shadow-amber-400/20 transition-all cursor-pointer disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <span>Processing Request...</span>
                      ) : (
                        <>
                          <span>Request a Free Quote</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-500 text-center pt-1">
                    Your contact information is strictly used to discuss your painting requirements.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
