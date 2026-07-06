import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonials } from '../data/mockData';

export const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  // Autoplay
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-8">
      {/* Quote Icon */}
      <div className="flex justify-center mb-6">
        <Quote className="w-12 h-12 text-amber-500/20 fill-amber-500/5" />
      </div>

      {/* Slider Content */}
      <div className="relative min-h-[280px] md:min-h-[220px] flex items-center justify-center overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="text-center max-w-3xl px-6 md:px-12"
          >
            {/* Rating */}
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-lg md:text-xl font-serif text-slate-800 leading-relaxed font-light italic mb-6">
              "{currentTestimonial.quote}"
            </p>

            {/* Author */}
            <div>
              <h4 className="text-sm uppercase tracking-[0.2em] text-slate-900 font-bold mb-0.5">
                {currentTestimonial.name}
              </h4>
              <p className="text-xs text-amber-600 font-medium tracking-wide">
                {currentTestimonial.role}
              </p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
                Acquired: {currentTestimonial.property}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-between items-center mt-8 max-w-xs mx-auto">
        <button
          onClick={prevSlide}
          className="w-10 h-10 rounded-full border border-slate-200 hover:border-amber-500/50 flex items-center justify-center text-slate-600 hover:text-amber-500 transition-all duration-300"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Indicators */}
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                index === currentIndex ? 'w-6 bg-amber-500' : 'bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="w-10 h-10 rounded-full border border-slate-200 hover:border-amber-500/50 flex items-center justify-center text-slate-600 hover:text-amber-500 transition-all duration-300"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
