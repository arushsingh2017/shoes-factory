import React from 'react'
import { Link } from 'react-router-dom';

const features = [
  {
    number: "01",
    title: "Quality Workmanship",
    description:
      "Careful stitching, finishing and assembly with attention to every production detail.",
  },
  {
    number: "02",
    title: "Own Machinery",
    description:
      "Our own machinery supports reliable production and better coordination throughout the manufacturing process.",
  },
  {
    number: "03",
    title: "Customer Requirements",
    description:
      "We work according to customer-provided designs, samples and specifications.",
  },
  {
    number: "04",
    title: "Production Commitment",
    description:
      "We focus on responsible order handling, clear communication and dependable service.",
  },
];

const capabilities = [
  {
    title: "Sports Shoe Uppers",
    description:
      "Sports footwear upper job work using mesh, textile and other materials as per customer requirements.",
    image: "/images/sports-upper.jpg",
  },
  {
    title: "Casual Shoe Uppers",
    description:
      "Upper manufacturing work for casual footwear designs with attention to comfort and finishing.",
    image: "/images/casual-upper.jpg",
  },
  {
    title: "Stitching & Assembly",
    description:
      "Careful stitching and component assembly according to the specifications of each order.",
    image: "/images/stitching.jpg",
  },
  {
    title: "Finishing & Inspection",
    description:
      "Attention to finishing, workmanship and order specifications before delivery.",
    image: "/images/quality-check.jpg",
  },
];

const process = [
  "Understanding customer requirements",
  "Material handling and preparation",
  "Stitching and upper assembly",
  "Finishing and workmanship checks",
  "Order coordination and delivery",
];

export default function About() {
  return (
    <div>
       <main className="bg-white text-[#071B3B]">

      {/* HERO SECTION */}
      <section className="relative min-h-[520px] flex items-center bg-[#071B3B] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('images/manufacturing.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-[#071B3B]/85" />

        <div className="relative max-w-7xl mx-auto w-full px-5 py-24">
          <div className="max-w-5xl m-auto">

            <span className="text-[#D4AF37] uppercase tracking-[5px] text-sm font-semibold">
              About PM Footwear
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mt-5">
              Crafting Quality Shoe Uppers with{" "}
              <span className="text-[#D4AF37]">
                Trust & Precision.
              </span>
            </h1>

            <p className="text-gray-200 text-base md:text-lg leading-8 mt-6 max-w-5xl m-auto">
              Your trusted B2B shoe upper job-work partner.
              We focus on quality workmanship, careful attention
              to detail and dependable production support for
              footwear manufacturers.
            </p>

            <div className="flex flex-wrap gap-4 mt-9  max-w-2xl border text-center m-auto">
              <Link
                to="/products"
                className="bg-[#D4AF37] text-[#071B3B] px-7 py-3.5 font-semibold hover:bg-white transition"
              >
                Explore Products
              </Link>

              <Link
                to="/contact"
                className="border border-white text-white px-7 py-3.5 font-semibold hover:bg-white hover:text-[#071B3B] transition"
              >
                Contact Us
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="py-20 md:py-28 px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div className="relative">
            <img
              src="/images/manufacturing.jpg"
              alt="PM Footwear shoe upper manufacturing"
              className="w-full h-[350px] md:h-[490px] object-cover"
            />

            <div className="absolute -bottom-6 -right-3 md:-right-6 bg-[#D4AF37] p-6 md:p-8">
              <p className="text-3xl font-bold text-[#071B3B]">
                B2B
              </p>
              <p className="text-sm font-semibold text-[#071B3B]">
                Shoe Upper Job Work
              </p>
            </div>
          </div>

          <div className="pt-5 md:pt-0">
            <span className="text-[#B18A20] uppercase tracking-[4px] text-sm font-semibold">
              Who We Are
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
              Your Trusted Shoe Upper Manufacturing Partner
            </h2>

            <div className="w-20 h-1 bg-[#D4AF37] mt-6 mb-7" />

            <p className="text-gray-600 leading-8">
              PM Footwear is a Delhi-based manufacturing unit
              specializing in B2B shoe upper job work for sports
              and casual footwear.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              With our own machinery, production setup and
              commitment to quality workmanship, we work with
              footwear manufacturers and businesses that need
              a dependable production partner.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              Our approach is simple: understand every order,
              follow the required specifications and focus on
              delivering quality work that builds long-term
              business relationships.
            </p>
          </div>

        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#F5F6F8] py-20 px-5">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#B18A20] uppercase tracking-[4px] text-sm font-semibold">
              Our Purpose
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Driven by Quality. Built on Trust.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-8 md:p-12 border-b-4 border-[#D4AF37]">
              <div className="text-4xl mb-5 text-[#D4AF37]">
                01
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-8">
                To provide dependable shoe upper job-work
                services through quality workmanship,
                transparent communication and a
                customer-focused approach.
              </p>
            </div>

            <div className="bg-[#071B3B] p-8 md:p-12 border-b-4 border-[#D4AF37]">
              <div className="text-4xl mb-5 text-[#D4AF37]">
                02
              </div>

              <h3 className="text-2xl font-bold mb-4 text-white">
                Our Vision
              </h3>

              <p className="text-gray-300 leading-8">
                To become a trusted manufacturing partner
                for footwear businesses by building lasting
                relationships and maintaining high standards
                of production.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 md:py-28 px-5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-[#B18A20] uppercase tracking-[4px] text-sm font-semibold">
              Why Choose PM Footwear
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
              Quality That Starts with the Details.
            </h2>

            <p className="text-gray-600 leading-8 mt-5 mb-9">
              Every order deserves attention, care and
              responsible workmanship. We focus on the
              details that matter to footwear manufacturers.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
              {features.map((item) => (
                <div key={item.number}>
                  <span className="text-[#D4AF37] font-bold text-sm">
                    {item.number}
                  </span>

                  <h3 className="font-bold text-lg mt-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-7 mt-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src="/images/manufacturing.jpg"
              alt="Shoe upper production workmanship"
              className="w-full h-[400px] md:h-[570px] object-cover"
            />
          </div>

        </div>
      </section>

      {/* MANUFACTURING CAPABILITIES */}
      <section className="bg-[#071B3B] py-20 md:py-28 px-5">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#D4AF37] uppercase tracking-[4px] text-sm font-semibold">
              What We Do
            </span>

            <h2 className="text-3xl md:text-5xl text-white font-bold mt-4">
              Our Manufacturing Capabilities
            </h2>

            <p className="text-gray-300 leading-7 mt-5">
              Dedicated shoe upper job-work services for
              sports and casual footwear manufacturers.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((item, index) => (
              <div
                key={item.title}
                className="bg-white group overflow-hidden"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <span className="text-[#B18A20] text-sm font-bold">
                    0{index + 1}
                  </span>

                  <h3 className="text-xl font-bold mt-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-7 mt-3">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* QUALITY COMMITMENT */}
      <section className="py-20 md:py-28 px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div className="order-2 md:order-1">
            <span className="text-[#B18A20] uppercase tracking-[4px] text-sm font-semibold">
              Our Commitment
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
              We Build Trust Through Our Work.
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              Quality is not just about the finished product.
              It is about every step involved in making it.
              At PM Footwear, we emphasize careful workmanship
              and attention to customer specifications.
            </p>

            <div className="mt-8 space-y-5">
              {process.map((item, index) => (
                <div key={item} className="flex gap-4 items-center">
                  <span className="w-9 h-9 flex-shrink-0 flex items-center justify-center bg-[#071B3B] text-[#D4AF37] font-bold">
                    {index + 1}
                  </span>

                  <p className="text-gray-700 font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2">
            <img
              src="/images/manufacturing.jpg"
              alt="Shoe upper quality inspection"
              className="w-full h-[380px] md:h-[540px] object-cover"
            />
          </div>

        </div>
      </section>

      {/* INFRASTRUCTURE AND CAPACITY */}
      <section className="bg-[#F5F6F8] py-20 px-5">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#B18A20] uppercase tracking-[4px] text-sm font-semibold">
              Our Infrastructure
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              Production Backed by Our Own Machinery.
            </h2>

            <p className="text-gray-600 leading-7 mt-5">
              Based in Delhi, PM Footwear operates with its
              own machinery and a production setup designed
              for B2B shoe upper job work.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

            {[
              {
                number: "5,000–10,000",
                label: "Pairs Monthly Capacity",
              },
              {
                number: "Delhi",
                label: "Manufacturing Location",
              },
              {
                number: "Own",
                label: "Machinery Setup",
              },
              {
                number: "B2B",
                label: "Job Work Specialization",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white p-6 md:p-9 text-center"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-[#B18A20]">
                  {item.number}
                </h3>

                <p className="text-gray-600 text-sm font-semibold mt-3">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative py-24 md:py-32 px-5 bg-[#071B3B] overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/images/manufacturing.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-[#071B3B]/70" />

        <div className="relative max-w-4xl mx-auto text-center">

          <span className="text-[#D4AF37] uppercase tracking-[4px] text-sm font-semibold">
            Let's Work Together
          </span>

          <h2 className="text-3xl md:text-5xl text-white font-bold mt-5 leading-tight">
            Looking for a Reliable Shoe Upper Job Work Partner?
          </h2>

          <p className="text-gray-300 text-base md:text-lg leading-8 mt-6">
            Let's work together to turn your footwear
            requirements into quality-crafted shoe uppers.
            Contact PM Footwear to discuss your next order.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <Link
              to="/contact"
              className="bg-[#D4AF37] text-[#071B3B] px-8 py-4 font-bold hover:bg-white transition"
            >
              Discuss Your Requirements
            </Link>

            <Link
              to="/products"
              className="border border-white text-white px-8 py-4 font-bold hover:bg-white hover:text-[#071B3B] transition"
            >
              Explore Our Products
            </Link>
          </div>

        </div>
      </section>

    </main>
    </div>
  )
}
