import React from 'react'
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Layers3,
  MapPin,
  PackageCheck,
  Scissors,
  Shirt,
  Workflow,
} from "lucide-react";

const materials = [
  {
    title: "Mesh",
    description:
      "Mesh material shoe uppers for sports footwear designs and customer-specific requirements.",
    image: "/images/mesh-material-h-job-work.png",
  },
  {
    title: "Synthetic",
    description:
      "Synthetic material uppers made according to the design and specifications shared by our customers.",
    image: "/images/synthetic-job-work.png",
  },
  {
    title: "Textile",
    description:
      "Textile-based shoe upper work for different casual and sports footwear requirements.",
    image: "/images/textile-job-work.png",
  },
];

const processes = [
  {
    number: "01",
    title: "Stitching",
    description:
      "We undertake shoe upper stitching work with attention to the design, construction and specifications provided by our customers.",
    icon: Scissors,
    image: "/images/why-choose-pm-footwear.jpg",
  },
  {
    number: "02",
    title: "Upper Assembly",
    description:
      "We assemble shoe upper components according to the required design and job-work specifications.",
    icon: Workflow,
    image: "/images/finishing.png",
  },
];
const capabilities = [
  "B2B shoe upper job work",
  "Sports shoe upper requirements",
  "Casual shoe upper requirements",
  "Stitching",
  "Upper Assembly",
];

export default function Manufacturing() {
  return (
    <div>
       <main className="bg-white text-[#17243A]">

      {/* HERO SECTION */}
      <section className="relative min-h-[420px] flex items-center overflow-hidden bg-[#071B3B]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: "url('/images/manufacturing.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071B3B] via-[#071B3B]/95 to-[#071B3B]/50" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-24 w-full">
          <div className=" m-auto">
            <span className="inline-flex items-center gap-2 text-[#D4AF37] text-sm font-semibold uppercase tracking-[3px] mb-6">
              <span className="w-8 h-[2px] bg-[#D4AF37]" />
              PM Footwear Manufacturing
            </span>

            <h1 className="text-4xl uppercase sm:text-5xl lg:text-5xl font-bold leading-tight text-white">
              Dedicated to 
              <span className=" text-[#D4AF37]">  Quality Shoe Upper</span> Job Work
            </h1>

            <p className="text-gray-300 text-base sm:text-lg leading-8 mt-7 ">
              PM Footwear specializes in B2B shoe upper job work,
              focusing on stitching and upper assembly using mesh,
              synthetic and textile materials.
            </p>

            {/* <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-[#D4AF37] text-[#071B3B] px-7 py-4 font-bold hover:bg-white transition duration-300"
              >
                Discuss Your Requirement
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center gap-3 border border-white/50 text-white px-7 py-4 font-semibold hover:bg-white hover:text-[#071B3B] transition duration-300"
              >
                Explore Our Work
              </Link>
            </div> */}
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden lg:block w-1/3 h-2 bg-[#D4AF37]" />
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center text-left">

          <div>
            <span className="text-[#B28B25] text-sm font-bold uppercase tracking-[3px]">
              Our Manufacturing Focus
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#071B3B] leading-tight mt-4">
              Specialized Shoe Upper
              <span className="text-[#B28B25]"> Job Work</span>
            </h2>

            <p className="text-gray-600 leading-8 mt-6">
              PM Footwear works with footwear businesses that require
              dependable shoe upper job-work support. Our in-house
              manufacturing activities focus on two key processes:
              stitching and upper assembly.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              We handle mesh, synthetic and textile materials for
              sports and casual shoe upper requirements, based on
              customer-provided designs and specifications.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {capabilities.map((item) => (
                <div key={item} className="flex gap-3 items-start rounded-lg">
                  <CheckCircle2
                    size={20}
                    className="text-[#B28B25] shrink-0 mt-1"
                  />
                  <span className="text-sm font-semibold text-[#071B3B]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/why-choose-pm-footwear.jpg"
              alt="PM Footwear shoe upper manufacturing workspace"
              className="w-full h-[420px] object-cover"
            />

            <div className="absolute -bottom-6 -left-5 sm:-left-7 bg-[#071B3B] text-white p-7 sm:p-9">
              <p className="text-4xl font-bold text-[#D4AF37]">
                5K–10K
              </p>
              <p className="text-sm text-gray-300 mt-2">
                Monthly pair capacity
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PRODUCTION PROCESSES */}
      <section className="bg-[#F5F6F8] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-[#B28B25] text-sm font-bold uppercase tracking-[3px]">
              What We Do
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#071B3B] mt-4">
              Our In-House Processes
            </h2>

            <p className="text-gray-600 leading-7 mt-4">
              Our confirmed in-house capabilities are focused on
              stitching and assembling shoe upper components.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {processes.map((process) => {
              const Icon = process.icon;

              return (
                <article
                  key={process.number}
                  className="bg-white group overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
                >
                  <div className="relative h-[280px] overflow-hidden">
                    <img
                      src={process.image}
                      alt={process.title + " process"}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />

                    <span className="absolute top-5 left-5 bg-[#D4AF37] text-[#071B3B] font-bold px-4 py-2">
                      {process.number}
                    </span>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#071B3B] text-[#D4AF37] flex items-center justify-center">
                        <Icon size={23} />
                      </div>

                      <h3 className="text-2xl font-bold text-[#071B3B]">
                        {process.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 leading-7 mt-5">
                      {process.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MATERIALS */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
            <div>
              <span className="text-[#B28B25] text-sm font-bold uppercase tracking-[3px]">
                Materials We Handle
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#071B3B] mt-4">
                Working With Different Materials
              </h2>
            </div>

            <p className="text-gray-600 max-w-md leading-7">
              We handle three confirmed material categories for
              customer-specific shoe upper job-work requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {materials.map((material, index) => (
              <article
                key={material.title}
                className="group border border-gray-200 bg-white hover:shadow-xl transition duration-300"
              >
                <div className="h-[260px] overflow-hidden">
                  <img
                    src={material.image}
                    alt={material.title + " shoe upper material"}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                </div>

                <div className="p-7">
                  <span className="text-[#B28B25] text-sm font-bold">
                    MATERIAL 0{index + 1}
                  </span>

                  <h3 className="text-2xl font-bold text-[#071B3B] mt-2">
                    {material.title}
                  </h3>

                  <p className="text-gray-600 leading-7 mt-4">
                    {material.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAPACITY / INFRASTRUCTURE */}
      <section className="bg-[#071B3B] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>
              <span className="text-[#D4AF37] text-sm font-bold uppercase tracking-[3px]">
                Our Infrastructure
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 leading-tight">
                Built Around Dedicated
                <span className="text-[#D4AF37]"> Job Work.</span>
              </h2>

              <p className="text-gray-300 leading-8 mt-6">
                Based in Delhi, PM Footwear operates with its own
                machinery and focuses on B2B shoe upper job work.
                Our monthly production capacity is approximately
                5,000 to 10,000 pairs.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 mt-8 text-[#D4AF37] font-bold border-b border-[#D4AF37] pb-2 hover:text-white hover:border-white transition"
              >
                Connect With Our Team
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-7">
                <Factory className="text-[#D4AF37]" size={30} />
                <h3 className="text-3xl font-bold text-white mt-6">
                  Own
                </h3>
                <p className="text-gray-400 mt-2 text-sm">
                  Machinery
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 p-7">
                <PackageCheck className="text-[#D4AF37]" size={30} />
                <h3 className="text-3xl font-bold text-white mt-6">
                  5K–10K
                </h3>
                <p className="text-gray-400 mt-2 text-sm">
                  Pairs monthly capacity
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 p-7">
                <MapPin className="text-[#D4AF37]" size={30} />
                <h3 className="text-3xl font-bold text-white mt-6">
                  Delhi
                </h3>
                <p className="text-gray-400 mt-2 text-sm">
                  Factory location
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 p-7">
                <Layers3 className="text-[#D4AF37]" size={30} />
                <h3 className="text-3xl font-bold text-white mt-6">
                  B2B
                </h3>
                <p className="text-gray-400 mt-2 text-sm">
                  Shoe upper job work
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/manufacturing-cta.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-[#071B3B]/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 text-center">
          <span className="text-[#D4AF37] text-sm font-bold uppercase tracking-[3px]">
            Let's Work Together
          </span>

          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-5 leading-tight">
            Your Shoe Upper Requirements.
            <span className="block text-[#D4AF37] mt-2">
              Our Job-Work Expertise.
            </span>
          </h2>

          <p className="text-gray-300 leading-8 mt-6 max-w-2xl mx-auto">
            Looking for a B2B partner for shoe upper stitching and
            assembly? Contact PM Footwear to discuss your materials,
            designs and job-work requirements.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#D4AF37] text-[#071B3B] px-8 py-4 font-bold mt-9 hover:bg-white transition"
          >
            Send Your Enquiry
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    </main>
    </div>
  )
}
