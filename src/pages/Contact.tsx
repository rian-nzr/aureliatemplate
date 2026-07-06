import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageSquare, Clock, ShieldCheck, HelpCircle } from 'lucide-react';
import { officeDetails } from '../data/mockData';
import { ContactForm } from '../components/ContactForm';
import { MapMockup } from '../components/MapMockup';

export const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      
      {/* HEADER HERO */}
      <div className="bg-slate-950 text-white py-16 md:py-20 relative overflow-hidden mb-16">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/30 via-transparent to-transparent z-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] opacity-5 z-0" />
        
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="text-amber-400 text-xs uppercase tracking-[0.4em] font-semibold mb-3 block">
            Private Client Desk
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-light tracking-wide mb-4">
            Connect with <span className="italic font-normal text-amber-100">Aurelia</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-300 font-light tracking-wide max-w-xl mx-auto leading-relaxed">
            Whether inquiring about a specific listing, scheduling a valuation, or requesting access to our private off-market register, our advisory desk is at your service.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left: Contact Info & Office Details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Direct Contact Cards */}
            <div className="bg-white border border-slate-150 p-6 md:p-8 rounded-sm shadow-xs flex flex-col gap-6">
              <h2 className="text-xl font-serif text-slate-900 pb-3 border-b border-slate-100">
                Direct Channels
              </h2>
              
              <ul className="flex flex-col gap-5 text-sm font-light text-slate-600">
                <li className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-amber-500 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-0.5">Corporate Office</span>
                    <span className="text-slate-800 leading-relaxed font-normal">{officeDetails.address}</span>
                  </div>
                </li>

                <li className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-amber-500 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-0.5">Telephone</span>
                    <span className="text-slate-800 font-normal">{officeDetails.phone}</span>
                  </div>
                </li>

                <li className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-amber-500 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-0.5">Secure Email</span>
                    <span className="text-slate-800 font-normal">{officeDetails.email}</span>
                  </div>
                </li>
              </ul>

              {/* Direct WhatsApp Shortcut */}
              <div className="pt-4 border-t border-slate-100">
                <a
                  href={`https://wa.me/${officeDetails.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs uppercase tracking-wider font-bold rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-md shadow-emerald-600/10 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Direct WhatsApp Advisory
                </a>
              </div>
            </div>

            {/* Office Hours Card */}
            <div className="bg-white border border-slate-150 p-6 md:p-8 rounded-sm shadow-xs flex flex-col gap-4">
              <h2 className="text-xl font-serif text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" />
                Office Hours
              </h2>
              <div className="flex flex-col gap-3 text-xs text-slate-600 font-light">
                {officeDetails.hours.map((hour, idx) => (
                  <div key={idx} className="flex justify-between items-center py-1.5 border-b border-slate-50 last:border-0">
                    <span className="font-medium text-slate-800">{hour.days}</span>
                    <span className="font-mono text-slate-500">{hour.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ / Discretion Guarantee */}
            <div className="bg-slate-950 border border-slate-900 p-6 rounded-sm flex gap-4 items-start text-white">
              <ShieldCheck className="w-10 h-10 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold mb-1.5">Discretion Guarantee</h4>
                <p className="text-[10px] text-slate-400 font-light leading-relaxed">
                  Aurelia Luxury Estates operates on an absolute institutional privacy protocol. All digital and physical communication channels are fully encrypted, and details are never shared with third-party aggregators or public registries.
                </p>
              </div>
            </div>

          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

        {/* OFFICE MAP */}
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-serif text-slate-900 mb-1">Our Corporate Headquarters</h2>
            <p className="text-xs text-slate-500 font-light leading-relaxed mb-4">
              Located in the heart of the Beverly Hills Golden Triangle, our private lounge is available for scheduled client consultations.
            </p>
          </div>
          <MapMockup
            lat={officeDetails.coordinates.lat}
            lng={officeDetails.coordinates.lng}
            address={officeDetails.address}
            title="Aurelia Corporate Headquarters"
          />
        </div>

      </div>
    </div>
  );
};
