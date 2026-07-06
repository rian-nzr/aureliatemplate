import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Award, Users, Mail, Phone, MessageSquare, Briefcase, GraduationCap, CheckCircle } from 'lucide-react';
import { agents } from '../data/mockData';
import { TestimonialSlider } from '../components/TestimonialSlider';

export const About: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      
      {/* HEADER HERO */}
      <div className="bg-slate-950 text-white py-16 md:py-24 relative overflow-hidden mb-16">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/30 via-transparent to-transparent z-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] opacity-5 z-0" />
        
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="text-amber-400 text-xs uppercase tracking-[0.4em] font-semibold mb-3 block">
            Our Story & Heritage
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-light tracking-wide mb-4">
            A Legacy of <span className="italic font-normal text-amber-100">Bespoke</span> Advisory
          </h1>
          <p className="text-xs md:text-base text-slate-300 font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            At Aurelia Luxury Estates, we redefine the relationship between investor and advisor. Built on discretion and absolute market intelligence, we represent the world's finest addresses.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* HERITAGE & PHILOSOPHY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 relative h-[400px] md:h-[500px]">
            <img
              src="/images/office.jpg"
              alt="Aurelia Living Room"
              className="w-full h-full object-cover rounded-sm border border-slate-200/40 shadow-xl"
            />
            {/* Elegant overlay frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-amber-500/40" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-amber-500/40" />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold">
              The Aurelia Ethos
            </span>
            <h2 className="text-3xl font-serif text-slate-900 leading-tight">
              An Architectural Eye. <br />A Private Client <span className="italic font-light">Focus</span>.
            </h2>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Founded in 2010 by Alexander Vance, Aurelia Luxury Estates was established as a direct alternative to large, institutional real estate firms. We believed that the ultra-luxury market demanded a level of focus, confidentiality, and deep architectural appreciation that mass-market brokerages simply could not provide.
            </p>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              We do not measure our success by the volume of listings on our books, but by the precision of our matches. Every estate we represent is treated as a singular work of art, deserving of bespoke editorial representation and highly targeted, private placement among our global register of qualified buyers.
            </p>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Whether acquiring a landmark penthouse in Manhattan or disposing of a legacy oceanfront villa in Malibu, our clients enjoy the steady hand of highly experienced, senior partners who manage every legal, structural, and financial detail with absolute precision.
            </p>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="bg-white border border-slate-200/60 p-8 md:p-12 rounded-sm shadow-xs mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
              Our Core Principles
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-slate-900">
              The Pillars of Our Practice
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Value 1 */}
            <div className="flex flex-col gap-4 text-center items-center">
              <div className="w-12 h-12 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif text-slate-900 font-medium">Absolute Discretion</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Our operations are protected by strict confidentiality standards. We never disclose client identities, financial parameters, or off-market histories.
              </p>
            </div>

            {/* Value 2 */}
            <div className="flex flex-col gap-4 text-center items-center">
              <div className="w-12 h-12 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif text-slate-900 font-medium">Architectural Integrity</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                We represent properties of significant architectural merit, choosing quality, engineering excellence, and design legacy over simple volume.
              </p>
            </div>

            {/* Value 3 */}
            <div className="flex flex-col gap-4 text-center items-center">
              <div className="w-12 h-12 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif text-slate-900 font-medium">Excellence in Execution</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                From quantitative valuation modeling to complex contract structures, we execute every detail of a transaction with flawless professional precision.
              </p>
            </div>

            {/* Value 4 */}
            <div className="flex flex-col gap-4 text-center items-center">
              <div className="w-12 h-12 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif text-slate-900 font-medium">Client Advocacy</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                We act as absolute fiduciaries. Your long-term wealth, security, and satisfaction are the sole metrics that define our success.
              </p>
            </div>

          </div>
        </section>

        {/* TEAM PROFILES */}
        <section className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
              Our Leadership
            </span>
            <h2 className="text-3xl font-serif text-slate-900">
              Meet Our Senior Partners
            </h2>
            <p className="text-xs text-slate-500 font-light mt-3 leading-relaxed">
              Our founding partners represent a combined 27+ years of elite experience in luxury real estate, managing complex, record-breaking transactions with seamless expertise.
            </p>
          </div>

          <div className="flex flex-col gap-16">
            {agents.map((agent, idx) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-slate-150 p-6 md:p-8 rounded-sm shadow-xs ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                
                {/* Agent Image */}
                <div className={`lg:col-span-4 aspect-[4/5] overflow-hidden rounded-sm border border-slate-200 shadow-md ${
                  idx % 2 === 1 ? 'lg:order-last' : ''
                }`}>
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-500"
                  />
                </div>

                {/* Agent Bio & Details */}
                <div className="lg:col-span-8 flex flex-col gap-5">
                  <div>
                    <span className="text-amber-600 text-xs uppercase tracking-[0.2em] font-bold block mb-1">
                      {agent.role}
                    </span>
                    <h3 className="text-2xl font-serif text-slate-900 mb-2">
                      {agent.name}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-light">
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4 text-amber-500" />
                        {agent.experience}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-amber-500" />
                        {agent.sales}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 font-light leading-relaxed">
                    {agent.bio}
                  </p>

                  {/* Specialties */}
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Specialties & Advisory Areas</h4>
                    <div className="flex flex-wrap gap-2">
                      {agent.specialties.map((specialty, sIdx) => (
                        <span key={sIdx} className="px-2.5 py-1 bg-slate-50 text-slate-700 border border-slate-200/60 rounded-sm text-[10px] tracking-wide font-light">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact Channels */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex gap-4 text-xs text-slate-500 font-light">
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-amber-500" />
                        {agent.phone}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-amber-500" />
                        {agent.email}
                      </span>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <a
                        href={`mailto:${agent.email}`}
                        className="p-2.5 border border-slate-200 hover:border-amber-500 text-slate-700 hover:text-amber-600 rounded-sm transition-all duration-300"
                        title="Email Agent"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                      <a
                        href={`https://wa.me/${agent.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs uppercase tracking-wider font-semibold rounded-sm transition-all duration-300 flex items-center gap-1.5"
                      >
                        <MessageSquare className="w-4 h-4" />
                        WhatsApp Chat
                      </a>
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-16 bg-white border border-slate-150 rounded-sm shadow-xs mb-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
              Endorsements
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-slate-900">
              Trusted by Industry Leaders
            </h2>
          </div>
          <TestimonialSlider />
        </section>

      </div>
    </div>
  );
};
