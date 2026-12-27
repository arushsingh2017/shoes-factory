import React from 'react'
import {
  MapPin,
  Settings,
  Factory,
  Footprints,
  ArrowUpRight,
} from "lucide-react";
import { Link } from 'react-router-dom';

const features = [
  {
    id: "01",
    title: "Delhi-Based Manufacturing",
    description:
      "A strategically located manufacturing facility in Delhi for smooth business coordination.",
    image: "casual-shose.png",
    icon: MapPin,
  },
  {
    id: "02",
    title: "In-House Machinery",
    description:
      "Our own machinery and dedicated production setup ensure better manufacturing control.",
    image: "casual-shose.png",
    icon: Settings,
  },
  {
    id: "03",
    title: "5,000–10,000 Pairs Monthly",
    description:
      "Production capacity to support bulk shoe upper job-work requirements.",
    image: "casual-shose.png",
    icon: Factory,
  },
  {
    id: "04",
    title: "Sports & Casual Specialization",
    description:
      "Specialized manufacturing of sports and casual shoe uppers.",
    image: "casual-shose.png",
    icon: Footprints,
  },
];

export default function Whychoose() {
  return (
   
  <section className="relative overflow-hidden bg-[#071426] px-5 py-20 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT COLUMN - FEATURES */}
          <div>

            <div className="mb-8 text-left">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D6A84F] text-left">
                Why Choose PM Footwear
              </span>

              <h2 className="mt-5 text-4xl font-bold uppercase leading-tight text-white sm:text-4xl">
                Built On Strength.
                <span className=" block text-[#D6A84F]">
                  Driven By Quality.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                Your trusted B2B manufacturing partner for sports
                and casual shoe upper job work. We combine
                manufacturing capability with dedicated expertise.
              </p>
            </div>

            {/* Four Feature Rows */}
            <div className="flex flex-col gap-2">

              {features.map((item) => {
                // const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="group flex items-center gap-4 border border-white/10 bg-[#10243B] p-3 transition duration-300 hover:border-[#D6A84F]/60 hover:bg-[#142D49] sm:gap-5 sm:p-4"
                  >

                    {/* Small Image */}
                    <div className="h-16 w-16 shrink-0 overflow-hidden sm:h-20 sm:w-20">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full  rounded-lg w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Text */}
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2 ">
                        {/* <span className="text-xs font-bold text-[#D6A84F]">
                          {item.id}
                        </span> */}
                        
                      </div>

                      <h3 className="text-base font-bold leading-6 text-white sm:text-lg text-left">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm text-left">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="hidden shrink-0 text-[#D6A84F] transition group-hover:-translate-y-1 group-hover:translate-x-1 sm:block"
                    />

                  </div>
                );
              })}

            </div>
          </div>

          {/* RIGHT COLUMN - LARGE IMAGE */}
          <div className="relative h-[500px] overflow-hidden border border-[#D6A84F]/30 sm:h-[650px]">

            <img
              src="why-choose-pm-footwear.jpg"
              alt="PM Footwear shoe upper manufacturing"
              className="absolute inset-0 h-full w-full object-cover transition duration-1000 hover:scale-105"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/20 to-transparent" />

            {/* Gold Border Accent */}
            <div className="absolute left-0 top-0 h-full w-1 bg-[#D6A84F]" />

            {/* Image Content */}
            <div className="absolute bottom-0 left-0 w-full p-7 sm:p-10">

              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D6A84F]">
                PM Footwear
              </span>

              <h3 className="mt-4 text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
                Quality Uppers.
                <span className="block text-[#D6A84F]">
                  Better Footwear.
                </span>
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
                Dedicated shoe upper job-work manufacturing
                for footwear brands and manufacturers.
              </p>


              <Link
                to="contact"
                className="mt-7 inline-flex items-center gap-4 bg-[#D6A84F] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#071426] transition hover:bg-white"
              >
                Work With Us
                <ArrowUpRight size={19} />
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>

  )
}
