import React from 'react'
// import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
      <section
      className="relative min-h-[500px] overflow-hidden bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(4, 15, 32, 0.98) 0%,
            rgba(4, 15, 32, 0.88) 48%,
            rgba(4, 15, 32, 0.55) 100%
          ),
          url('shoose-upper-job-work.png')
        `,
      }}
    >
      {/* Gold glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#D6A84F]/10 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto grid min-h-[550px] max-w-7xl items-center px-6 py-24  lg:px-10">

        {/* Content */}
        <div className='text-center'>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-[#D6A84F]" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D6A84F]">
              PM Footwear | Manufacturing Excellence
            </span>
          </div>

          <h1 className="text-4xl font-bold uppercase leading-[1.05] sm:text-7xl lg:text-6xl text-left ">
            Precision
            <span className="text-[#D6A84F]">.Shoe Upper.</span>
            <span className="">Job Work.</span>
          </h1>

          <p className="mt-7 text-lg leading-8 text-slate-300 text-left">
            Your trusted manufacturing partner for premium sports
            and casual shoe uppers. Quality craftsmanship,
            reliable production and scalable job-work solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-200">
            {[
              "Sports Shoe Uppers",
              "Casual Shoe Uppers",
              "Bulk Production",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 border p-2">
                {/* <CheckCircle2 size={17} className="text-[#D6A84F]" /> */}
                {item}
              </div>
            ))}
          </div>

      
        </div>

       

      </div>
    </section>
  )
}
