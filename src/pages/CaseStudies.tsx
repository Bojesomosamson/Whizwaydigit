import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { projectsData } from '../data/projects';
import { Sparkles, ArrowRight, ArrowUpRight, TrendingUp, ShieldAlert, CheckCircle, ChevronLeft, Maximize2, X } from 'lucide-react';

export default function CaseStudies() {
  const { state, navigate } = useRouter();
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state.projectSlug]);

  // GENERAL INDEX VIEW
  if (!state.projectSlug) {
    return (
      <div className="space-y-16 py-16 animate-fade-in text-slate-800">
        
        {/* Hero Header */}
        <section className="relative overflow-hidden pt-8 pb-10 text-center max-w-4xl mx-auto px-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-mono font-extrabold text-cyan-400 tracking-widest uppercase">
            ✦ CLINICAL RESULTS & ANALYTICS
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-secondary tracking-tight mt-3">
            Bespoke Case Studies & Real Outcomes.
          </h1>
          <p className="text-slate-500 font-sans max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed mt-3">
            We focus strictly on measurable conversion metrics. Explore how Samson B and the WhizwayDigit team audit and rebuild platforms to secure immediate business growth.
          </p>
        </section>

        {/* List of Case Studies Grid matching layout */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {projectsData.map((project) => (
              <div
                key={project.slug}
                className="bg-slate-900 border border-white/10 rounded-3xl p-5 sm:p-6 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-300 shadow-2xl group relative overflow-hidden"
              >
                {/* Top Image Showcase Area */}
                <div 
                  onClick={() => navigate(`/case-studies/${project.slug}`)}
                  className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950 p-2 border border-white/10 group-hover:border-cyan-500/30 transition-all flex items-center justify-center cursor-pointer"
                >
                  {/* Floating Badges */}
                  <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1 bg-blue-600 text-white font-extrabold text-[11px] rounded-full shadow-lg border border-blue-400/30">
                      {project.platformBadge || 'WordPress & Elementor'}
                    </span>
                    <span className="px-3 py-1 bg-emerald-500 text-slate-950 font-extrabold text-[11px] rounded-full shadow-lg border border-emerald-300/40">
                      {project.metricBadge || project.metrics[0]?.value}
                    </span>
                  </div>

                  {/* Project Image Preview */}
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  ) : (
                    <div className={`w-full h-full rounded-xl bg-gradient-to-tr ${project.imageColor}`} />
                  )}
                </div>

                {/* Card Body & Text Alignment */}
                <div className="pt-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight group-hover:text-cyan-300 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed mt-2 line-clamp-2">
                      {project.tagline || project.description}
                    </p>
                  </div>

                  {/* Footer info row matching layout */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4 mt-2">
                    <div className="text-xs font-mono">
                      <span className="text-cyan-400 font-bold">Key Metric: </span>
                      <span className="text-white font-extrabold">{project.keyMetricText || (project.metrics[0]?.value + ' ' + project.metrics[0]?.label)}</span>
                    </div>

                    <button
                      onClick={() => navigate(`/case-studies/${project.slug}`)}
                      className="text-xs font-bold text-cyan-400 group-hover:text-cyan-300 hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    );
  }

  // DEDICATED CASE STUDY DETAIL VIEW
  const project = projectsData.find((p) => p.slug === state.projectSlug);

  if (!project) {
    return (
      <div className="py-32 text-center space-y-4">
        <h2 className="font-display font-bold text-lg text-brand-secondary">Case Study Not Found</h2>
        <button onClick={() => navigate('/case-studies')} className="px-4 py-2 bg-brand-primary text-white text-xs font-semibold rounded-lg">
          Back to Case Studies
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-16 py-16 animate-fade-in text-slate-800 text-left">
      
      {/* 1. HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div
          onClick={() => navigate('/case-studies')}
          className="inline-flex items-center gap-1 text-xs text-cyan-500 font-bold cursor-pointer hover:underline mb-6"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Case Studies</span>
        </div>

        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display font-extrabold text-xs text-cyan-400 tracking-widest uppercase font-mono bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              {project.platformBadge || 'CASE STUDY'}
            </span>
            <span className="text-xs text-slate-500 font-mono">Client: {project.client} | Year: {project.year}</span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-cyan-300 text-xs font-mono font-bold rounded-full border border-cyan-500/30 shadow-sm transition-all"
              >
                <span>Visit Live Platform</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-secondary leading-tight tracking-tight">
            {project.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-sans max-w-3xl">
            {project.tagline}
          </p>
        </div>
      </section>

      {/* Project Hero Banner Image - Fully visible & uncropped */}
      {project.imageUrl && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            onClick={() => setLightboxImg(project.imageUrl || null)}
            className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-800 relative group bg-slate-950 p-3 sm:p-6 flex items-center justify-center cursor-zoom-in transition-all duration-300 hover:border-cyan-500/40"
          >
            <img
              src={project.imageUrl}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[640px] object-contain rounded-2xl group-hover:scale-[1.008] transition-transform duration-500"
            />
            
            {/* Click to inspect full resolution badge */}
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-900 border border-white/20 text-white text-xs font-mono font-bold shadow-lg backdrop-blur-sm transition-all pointer-events-none group-hover:border-cyan-400">
              <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Click image to inspect in full resolution</span>
              <span className="sm:hidden">Tap to zoom</span>
            </div>
          </div>
        </section>
      )}

      {/* 2. LIVE TELEMETRY DASHBOARD CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl shadow-xl border border-white/40 p-8 bg-slate-900 text-white grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="space-y-1.5 border-r border-white/10 last:border-none">
              <span className="block font-display font-extrabold text-4xl text-cyan-300 tracking-tight leading-none">
                {metric.value}
              </span>
              <span className="text-xs font-display font-bold text-white block">
                {metric.label}
              </span>
              <span className="text-[10px] text-slate-400 font-sans block leading-tight max-w-[200px] mx-auto">
                {metric.description}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PROBLEM & SOLUTION BODY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Story Narrative */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* The Problem */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-rose-500 font-display font-bold text-sm uppercase tracking-wider">
                <ShieldAlert className="w-5 h-5" />
                <span>The Core Bottleneck</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl text-brand-secondary">
                Legacy Constraints and Lost Conversions
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                {project.problem}
              </p>
            </div>

            {/* The Solution */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-primary font-display font-bold text-sm uppercase tracking-wider">
                <TrendingUp className="w-5 h-5" />
                <span>Bespoke Solution Engineering</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl text-brand-secondary">
                Bypassing Clunkiness for Sub-Second Visuals
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>

            {/* Quantitative Results */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-500 font-display font-bold text-sm uppercase tracking-wider">
                <CheckCircle className="w-5 h-5" />
                <span>Verified Quantitative Achievements</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl text-brand-secondary">
                Clinical Revenue Moats Secured
              </h2>
              <ul className="space-y-3">
                {project.results.map((result, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-sans">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Sidebar Testimonial Card */}
          <div className="lg:col-span-4">
            {project.testimonial && (
              <div className="glass-panel bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
                <span className="font-display font-extrabold text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                  CLIENT TESTIMONIAL
                </span>
                
                <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed font-sans">
                  "{project.testimonial.quote}"
                </p>

                <div className="flex items-center gap-3 border-t border-slate-100 pt-5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-display font-bold text-white text-xs">
                    {project.testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-brand-secondary">{project.testimonial.author}</h4>
                    <p className="text-[10px] text-slate-400 font-mono">{project.testimonial.role}, {project.testimonial.company}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 4. CALL TO ACTION BOARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden text-center border border-white/10 shadow-2xl space-y-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_bottom,#0284C7,transparent_50%)] opacity-35" />
          
          <div className="relative z-10 max-w-xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/15 rounded-full text-[10px] font-mono tracking-widest uppercase text-cyan-300 font-bold">
              ESTABLISH YOUR COMPETITIVE MOAT
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
              Ready for Similar Growth Metrics?
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Stop settling for legacy template delays. Let's host a free call to review your layout bottlenecks and outline custom, sub-second conversion pipelines.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => navigate('/contact')}
              className="px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs rounded-xl shadow-lg transition-all duration-200 cursor-pointer"
            >
              Start Your Project
            </button>
            <button
              onClick={() => navigate('/book-a-call')}
              className="px-6 py-3.5 bg-white/10 border border-white/15 hover:bg-white/20 text-white font-bold text-xs rounded-xl transition-all duration-200 cursor-pointer"
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      {/* LIGHTBOX ZOOM MODAL */}
      {lightboxImg && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-8 animate-fade-in text-left">
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 cursor-pointer z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 shadow-2xl relative p-2 bg-slate-950 flex items-center justify-center">
            <img
              src={lightboxImg}
              alt="Fullscreen Case Study Screenshot"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[85vh] object-contain mx-auto rounded-xl"
            />
          </div>
        </div>
      )}

    </div>
  );
}
