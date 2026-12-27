import React from 'react'
import { ArrowUpRight } from "lucide-react";
import { Link } from 'react-router-dom';

export default function CallToAction() {
  return (
    <section
      className="relative flex min-h-[600px] items-center overflow-hidden bg-cover bg-right bg-no-repeat sm:min-h-[650px]"
      style={{
        backgroundImage: "url('/shoose-upper-job-work.png')",
      }}
    >
      {/* Monolithic dark overlay */}
      <div className="absolute inset-0 bg-[#061426]/8" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061426] via-[#061426]/85 to-[#061426]/30" />

      {/* Bottom dark shadow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#061426]/80 via-transparent to-[#061426]/30" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-6">
        {/* Main Heading */}
        <h2 className=" text-5xl font-bold uppercase leading-[2.05] tracking-tight text-white sm:text-6xl lg:text-6xl">
          Your Vision.
          <span className=" block1 text-[#D6A84F]">
            &nbsp; Our Craft.
          </span>
          <span className="block">
            One Strong  Partnership.
          </span>
         
        </h2>

        {/* Description */}
        <p className="mt-8 text-base leading-8 text-slate-300 sm:text-lg max-w-2xl m-auto">
          Looking for a dependable shoe upper job-work
          manufacturing partner? PM Footwear brings together
          dedicated machinery, production capabilities and
          specialized expertise in sports and casual shoe uppers.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap items-center gap-6 max-w-lg   m-auto">

          <Link
            to="contact"
            className="group inline-flex items-center gap-8 bg-[#D6A84F] px-8 py-5 text-sm font-black uppercase tracking-widest text-[#071426] transition-all duration-300 hover:bg-white"
          >
            Start Your Job Work
            <ArrowUpRight
              size={22}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          <a
            href="tel:+8586851990"
            className="border-b border-white/50 pb-2 text-sm font-bold uppercase tracking-widest text-white transition hover:border-[#D6A84F] hover:text-[#D6A84F]"
          >
            Contact Our Team
          </a>

        </div>

      

      </div>

      {/* Decorative Gold Line */}
      <div className="absolute right-0 top-0 hidden h-full w-[5px] bg-[#D6A84F] lg:block" />

    </section>
  )
}
