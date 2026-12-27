import React from 'react'
import {

  ArrowUpRight,

} from "lucide-react";
const categories = [
  {
    id: 1,
    number: "01",
    title: "Sport Shoes",
    subtitle: "UPPER COLLECTION",
    description:
      "Precision-crafted sports shoe uppers designed for comfort, durability and performance.",
    image: "/sport-shose-upper.png",
    link: "/product",
  },
  {
    id: 2,
    number: "02",
    title: "Casual Shoes",
    subtitle: "UPPER COLLECTION",
    description:
      "Quality casual shoe uppers combining modern design with excellent craftsmanship.",
    image: "/casual-shose.png",
    link: "/product",
  },
];
export default function ShoseCategories() {

  return (
    <section className="bg-[#fff] px-5 py-24 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <span className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.3em] text-[#D6A84F]">
              <span className="h-[2px] w-10 bg-[#D6A84F]" />
              What We Manufacture
            </span>

            <h2 className="mt-5 text-4xl font-bold uppercase leading-tight  sm:text-5xl lg:text-6xl text-[#010132]">
              Our Shoe Upper
              <span className="block text-[#D6A84F]">
                Categories.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-slate-400">
            Specialized B2B shoe upper job-work solutions
            for footwear manufacturers and brands.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid gap-6 md:grid-cols-2">

          {categories.map((item) => (
            <div
              key={item.id}
              className="group relative min-h-[480px] overflow-hidden rounded-lg  bg-[#10223A] sm:min-h-[560px] "
            >

              {/* Background Image */}
              <img
                src={item.image}
                alt={`${item.title} Upper Manufacturing`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06101F] via-[#06101F]/50 to-black/10 transition duration-500 group-hover:from-[#06101F]/95" />

              {/* Gold Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D6A84F]/10 via-transparent to-transparent opacity-60" />

              {/* Card Content */}
              <div className="relative flex min-h-[480px] flex-col justify-between p-7 sm:min-h-[560px] sm:p-10">

                {/* Top */}
                <div className="flex items-center justify-between">
                  {/* <span className="border border-[#D6A84F]/60 px-4 py-2 text-xs font-bold tracking-[0.2em] text-[#D6A84F]">
                    {item.subtitle}
                  </span> */}

                  <span className="text-4xl font-black text-white/30">
                    {/* {item.number} */}
                  </span>
                </div>

                {/* Bottom */}
                <div className="max-w-lg">

                  {/* <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.25em] text-[#D6A84F]">
                    PM FOOTWEAR
                  </span> */}

                  <h3 className="text-4xl font-black uppercase leading-tight text-white sm:text-5xl">
                    {item.title}
                    <span className="block text-[#D6A84F]">
                      Upper
                    </span>
                  </h3>

                  <p className="mt-5 max-w-md text-sm leading-7 text-slate-300 sm:text-base">
                    {item.description}
                  </p>

                  <a
                    href={item.link}
                    className="mt-8 inline-flex items-center gap-5 border border-[#D6A84F] bg-[#D6A84F] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#071426] transition-all duration-300 hover:bg-transparent hover:text-[#D6A84F]"
                  >
                    Explore Collection
                    <ArrowUpRight
                      size={20}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}
