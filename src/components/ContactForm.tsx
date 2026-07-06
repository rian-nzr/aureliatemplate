import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Calendar, MessageSquare, Phone, User, Mail } from 'lucide-react';
import { Agent } from '../data/mockData';

interface ContactFormProps {
  agent?: Agent;
  propertyName?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ agent, propertyName }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: propertyName 
      ? `I am interested in scheduling a private viewing for ${propertyName}. Please contact me to arrange a suitable time.` 
      : '',
    newsletter: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form (except message template if on property page)
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        message: propertyName 
          ? `I am interested in scheduling a private viewing for ${propertyName}. Please contact me to arrange a suitable time.` 
          : '',
        newsletter: true,
      });
    }, 1500);
  };

  return (
    <div className="bg-slate-950 border border-slate-900 p-6 md:p-8 rounded-sm shadow-2xl relative overflow-hidden">
      {/* Premium subtle gold accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="contact-form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <div>
              <h3 className="text-lg md:text-xl font-serif text-white mb-2">
                {agent ? `Inquire with ${agent.name}` : "Schedule a Private Advisory"}
              </h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                {agent 
                  ? `${agent.role} will personally handle your request with absolute discretion.`
                  : "Complete the form below, and one of our private client advisors will contact you shortly."}
              </p>
            </div>

            {/* Name Input */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Alexander Sterling"
                  className="w-full bg-slate-900/60 border border-slate-800 text-white text-sm pl-10 pr-4 py-3 rounded-sm focus:outline-none focus:border-amber-500/50 transition-all duration-300 placeholder:text-slate-600"
                />
              </div>
            </div>

            {/* Email & Phone Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className="w-full bg-slate-900/60 border border-slate-800 text-white text-sm pl-10 pr-4 py-3 rounded-sm focus:outline-none focus:border-amber-500/50 transition-all duration-300 placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (310) 555-0123"
                    className="w-full bg-slate-900/60 border border-slate-800 text-white text-sm pl-10 pr-4 py-3 rounded-sm focus:outline-none focus:border-amber-500/50 transition-all duration-300 placeholder:text-slate-600"
                  />
                </div>
              </div>
            </div>

            {/* Preferred Viewing Date (Optional) */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="date" className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                Preferred Date for Viewing <span className="text-slate-500">(Optional)</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Calendar className="w-4 h-4" />
                </span>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-slate-900/60 border border-slate-800 text-white text-sm pl-10 pr-4 py-3 rounded-sm focus:outline-none focus:border-amber-500/50 transition-all duration-300 [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Message Area */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                Message / Specific Requirements
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-4 text-slate-500">
                  <MessageSquare className="w-4 h-4" />
                </span>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your ideal timeline, specific amenities required, or any other questions..."
                  className="w-full bg-slate-900/60 border border-slate-800 text-white text-sm pl-10 pr-4 py-3 rounded-sm focus:outline-none focus:border-amber-500/50 transition-all duration-300 placeholder:text-slate-600 resize-none"
                />
              </div>
            </div>

            {/* Newsletter Opt-in */}
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleCheckboxChange}
                className="mt-1 accent-amber-500 rounded border-slate-800 bg-slate-900 text-amber-500 focus:ring-0 focus:ring-offset-0"
              />
              <span className="text-xs text-slate-400 font-light leading-snug">
                I agree to receive private market listings and luxury real estate reports. I understand my data will be handled with absolute privacy.
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-4 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/40 text-slate-950 text-xs uppercase tracking-[0.25em] font-bold transition-all duration-300 rounded-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 cursor-pointer"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-slate-950" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing Request...
                </span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Send Private Inquiry
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center text-center py-12"
          >
            <CheckCircle className="w-16 h-16 text-amber-500 mb-6 animate-pulse" />
            <h3 className="text-xl font-serif text-white mb-3">Inquiry Successfully Registered</h3>
            <p className="text-sm text-slate-300 font-light max-w-sm mx-auto leading-relaxed mb-6">
              Thank you for contacting Aurelia Estates. Your request has been securely logged on our private register.
            </p>
            <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-sm text-left max-w-sm w-full mb-6">
              <p className="text-[10px] uppercase tracking-wider text-amber-500 font-bold mb-1">What happens next?</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {agent 
                  ? `Alexander Vance's executive assistant will review your schedule details and coordinate with ${agent.name} directly. You will receive a direct call or secure email within 2 business hours.`
                  : "A dedicated Private Client Advisor will contact you within 2 business hours to discuss your criteria or schedule a private showing."}
              </p>
            </div>
            <button
              onClick={() => setIsSuccess(false)}
              className="px-6 py-2.5 border border-slate-800 hover:border-amber-500/50 text-slate-400 hover:text-amber-400 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 rounded-sm"
            >
              Submit Another Inquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
