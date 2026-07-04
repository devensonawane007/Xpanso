'use client';

import React from 'react';
import { FileText, Award, ShieldCheck, Download } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';

export default function Resume() {
  return (
    <section
      id="resume"
      className="relative w-full py-24 md:py-32 bg-rich-black px-6 md:px-12 border-t border-soft-white/5"
    >
      {/* Background Lighting Detail */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-graphite/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold mb-4 font-semibold block">
            06 / CREDENTIALS
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-soft-white tracking-tight leading-tight">
            Verified expertise. <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-soft-white to-metallic-gold">
              No compromises.
            </span>
          </h2>
          <p className="text-warm-silver text-sm md:text-base font-light mt-6 max-w-xl leading-relaxed">
            XPANSO is founded by two engineers with years of production experience in high-tier creative agencies and scale-up tech teams. Here is our verified capability roster.
          </p>
        </div>

        {/* Roster / Dossier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch mb-16">
          
          {/* Dossier: Creative Lead */}
          <div className="relative rounded-2xl border border-soft-white/5 bg-graphite/10 p-8 md:p-10 flex flex-col justify-between backdrop-blur-sm hover:border-soft-white/10 transition-colors duration-500">
            {/* Top corner stamp */}
            <div className="absolute top-4 right-6 text-[9px] font-mono text-metallic-gold/60 tracking-wider">
              XP_SEC_ROSTER // ID_01
            </div>

            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-metallic-gold/5 border border-metallic-gold/20 flex items-center justify-center text-metallic-gold shadow-md">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-normal text-soft-white tracking-wide">
                    Creative Design Engineer
                  </h3>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-warm-silver/50">
                    UI development & motion architecture
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-metallic-gold font-mono mb-2">
                    Verified Competencies
                  </h4>
                  <p className="text-sm text-soft-white/90 leading-relaxed font-light">
                    Advanced layout rendering, complex math-based Canvas/WebGL particle physics, timeline orchestration via GSAP, accessible components, semantic SEO structures.
                  </p>
                </div>

                <div className="border-t border-soft-white/5 pt-4">
                  <h4 className="text-xs uppercase tracking-wider text-metallic-gold font-mono mb-2">
                    Agency Tenure Highlights
                  </h4>
                  <p className="text-sm text-warm-silver leading-relaxed font-light">
                    Led frontend design implementation at premium digital design houses. Constructed modular UI systems for global platforms, receiving multiple nominations for creative excellence.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-soft-white/5 pt-6 mt-8 flex items-center justify-between text-[10px] font-mono text-warm-silver/40">
              <span>STATUS: ACTIVE_PARTNER</span>
              <span className="text-soft-white/20">CRED_01 // SECURE</span>
            </div>
          </div>

          {/* Dossier: Architect Lead */}
          <div className="relative rounded-2xl border border-soft-white/5 bg-graphite/10 p-8 md:p-10 flex flex-col justify-between backdrop-blur-sm hover:border-soft-white/10 transition-colors duration-500">
            {/* Top corner stamp */}
            <div className="absolute top-4 right-6 text-[9px] font-mono text-warm-silver/60 tracking-wider">
              XP_SEC_ROSTER // ID_02
            </div>

            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-warm-silver/5 border border-warm-silver/20 flex items-center justify-center text-warm-silver shadow-md">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-normal text-soft-white tracking-wide">
                    Systems Architecture Lead
                  </h3>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-warm-silver/50">
                    Infrastructure & API orchestration
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-warm-silver font-mono mb-2">
                    Verified Competencies
                  </h4>
                  <p className="text-sm text-soft-white/90 leading-relaxed font-light">
                    Designing distributed API micro-networks, low-latency queries, stateless secure server systems, cloud infrastructure (Docker, GCP, Firebase), transactional safety.
                  </p>
                </div>

                <div className="border-t border-soft-white/5 pt-4">
                  <h4 className="text-xs uppercase tracking-wider text-warm-silver font-mono mb-2">
                    Scale-up Tenure Highlights
                  </h4>
                  <p className="text-sm text-warm-silver leading-relaxed font-light">
                    Architected server infrastructures handling heavy transactional traffic at high-growth SaaS corporations. Designed robust API integrations and security schemas.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-soft-white/5 pt-6 mt-8 flex items-center justify-between text-[10px] font-mono text-warm-silver/40">
              <span>STATUS: ACTIVE_PARTNER</span>
              <span className="text-soft-white/20">CRED_02 // SECURE</span>
            </div>
          </div>

        </div>

        {/* Premium Dossier Download Action */}
        <div className="flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-dashed border-soft-white/10 bg-graphite/5 max-w-2xl mx-auto">
          <FileText className="w-8 h-8 text-metallic-gold/70 mb-4" />
          <h3 className="text-lg font-normal text-soft-white tracking-wide mb-2">
            Verified Studio Credentials
          </h3>
          <p className="text-xs text-warm-silver/70 max-w-sm mb-6 leading-relaxed">
            Access our unified dossier containing detailed tech sheets, project references, academic qualifications, and direct contacts in PDF format.
          </p>

          <Magnetic strength={0.15}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert('Dossier download triggered. Note: This downloads the verified portfolio credentials sheet.');
              }}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-soft-white text-rich-black text-xs font-semibold uppercase tracking-widest hover:bg-metallic-gold hover:text-rich-black transition-all duration-300 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download Dossier</span>
            </a>
          </Magnetic>
        </div>

      </div>
    </section>
  );
}
