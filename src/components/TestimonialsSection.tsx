import React from 'react';
import { TESTIMONIALS } from '../data/content';
import { Quote, Star, Award } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="cases" className="py-20 bg-white border-b border-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-gray-900">
            O que dizem os gestores que confiam a sua marca à{' '}
            <span className="text-mainardi-gradient">Mainardi Embalagens</span>.
          </h2>
          <p className="text-base text-gray-600">
            Histórias reais de liderança de mercado, superação de prazos e aumento comprovado de percepção de valor.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white border border-gray-200 hover:border-[#E52E35]/60 rounded-2xl p-8 transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col justify-between space-y-6 relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#E52E35]/20" />
                </div>

                <p className="text-sm text-gray-700 leading-relaxed italic font-serif">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Metric Card & Author Info */}
              <div className="pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#E52E35]"
                  />
                  <div>
                    <h4 className="text-sm font-serif font-bold text-gray-900">
                      {testimonial.author}
                    </h4>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                    <span className="text-[10px] text-[#E52E35] font-bold">
                      {testimonial.company}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-right shrink-0">
                  <span className="text-xl font-serif font-black text-[#E52E35] block">
                    {testimonial.metric}
                  </span>
                  <span className="text-[10px] text-gray-500 font-medium block">
                    {testimonial.metricLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Executive Guarantee Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-[#FAF8F5] border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#E52E35]/10 text-[#E52E35]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900">
                Compromisso Rígido de Sigilo e NDA
              </h4>
              <p className="text-xs text-gray-600">
                Assinamos acordo de confidencialidade para lançamentos não divulgados e feiras exclusivas.
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/5511998765432?text=${encodeURIComponent(
              'Olá! Gostaria de agendar uma reunião técnica sob confidencialidade NDA para meu lançamento.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#E52E35] hover:underline whitespace-nowrap"
          >
            Agendar Reunião Sob NDA →
          </a>
        </div>
      </div>
    </section>
  );
};
