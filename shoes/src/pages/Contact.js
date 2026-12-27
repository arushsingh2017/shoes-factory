import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const contactInfo = [
  {
    icon: "📍",
    title: "Our Location",
    detail: "Delhi, India",
    description: "Our shoe upper manufacturing unit.",
  },
  {
    icon: "📞",
    title: "Call Us",
    detail: "[Your Phone Number]",
    description: "Contact us for business enquiries.",
  },
  {
    icon: "✉️",
    title: "Email Us",
    detail: "[Your Business Email]",
    description: "Send your requirements and enquiries.",
  },
  {
    icon: "🏭",
    title: "Business Type",
    detail: "B2B Job Work",
    description: "Sports & Casual Shoe Upper Manufacturing.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    quantity: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      "New Business Enquiry - PM Footwear"
    );

    const body = encodeURIComponent(`
Name: ${formData.name}
Company: ${formData.company}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Quantity: ${formData.quantity}

Message:
${formData.message}
    `);

    window.location.href =
      `mailto:[YOUR_EMAIL]?subject=${subject}&body=${body}`;
  };
  return (
    <div>
      <main className="bg-white text-[#071B3B]">

      {/* HERO SECTION */}
      <section className="relative min-h-[420px] flex items-center bg-[#071B3B]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/shoose-upper-job-work.png')",
          }}
        />

        <div className="absolute inset-0 bg-[#071B3B]/85" />

        <div className="relative max-w-7xl mx-auto px-5 py-24 w-full">

          <div className="max-w-6xl m-auto">

            <span className="text-[#D4AF37] uppercase tracking-[5px] text-sm font-semibold">
              Contact PM Footwear
            </span>

            <h1 className="text-4xl md:text-5xl uppercase text-white font-bold mt-5 leading-tight">
              Let's Build Something
              <span className="text-[#D4AF37]">
                {" "}Quality Together
              </span>
            </h1>

            <p className="text-gray-300 text-base md:text-lg leading-8 mt-6">
              Looking for a reliable shoe upper job-work
              manufacturing partner? Connect with PM Footwear
              to discuss your designs, production requirements
              and business opportunities.
            </p>

            {/* <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#enquiry"
                className="bg-[#D4AF37] text-[#071B3B] px-8 py-4 font-bold hover:bg-white transition"
              >
                Send An Enquiry
              </a>

              <Link
                to="/products"
                className="border border-white text-white px-8 py-4 font-bold hover:bg-white hover:text-[#071B3B] transition"
              >
                Explore Products
              </Link>
            </div> */}

          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="py-16 px-5">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <span className="text-[#B18A20] uppercase tracking-[4px] text-sm font-semibold">
              Get In Touch
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              We're Here to Connect
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto leading-7">
              Have a question or a new production requirement?
              Our team welcomes enquiries from footwear
              manufacturers and business partners.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {contactInfo.map((item) => (
              <div
                key={item.title}
                className="bg-[#F7F7F7] p-7 text-center border-b-2 border-transparent hover:border-[#D4AF37] hover:shadow-lg transition"
              >
                <div className="w-14 h-14 bg-[#071B3B] text-[#D4AF37] flex items-center justify-center mx-auto text-2xl">
                  {item.icon}
                </div>

                <h3 className="font-bold text-lg mt-5">
                  {item.title}
                </h3>

                <p className="text-[#B18A20] font-semibold mt-2 break-words">
                  {item.detail}
                </p>

                <p className="text-gray-500 text-sm mt-3 leading-6">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ENQUIRY FORM + IMAGE */}
      <section
        id="enquiry"
        className="bg-[#F5F6F8] py-20 px-5"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start text-left">

          {/* LEFT CONTENT */}
          <div>

            <span className="text-[#B18A20] uppercase tracking-[4px] text-sm font-semibold">
              Business Enquiry
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
              Tell Us About Your
              <span className="text-[#B18A20]">
                {" "}Requirements.
              </span>
            </h2>

            <p className="text-gray-600 leading-8 mt-6">
              Whether you are planning a new footwear
              collection or looking for a dependable shoe
              upper job-work partner, we are ready to
              understand your requirements.
            </p>

            <img
              src="/images/manufacturing.jpg"
              alt="Shoe upper manufacturing at PM Footwear"
              className="w-full h-[280px] md:h-[370px] object-cover mt-9"
            />

            <div className="bg-[#071B3B] p-7 ">
              <h3 className="text-xl text-white font-bold">
                Why Connect With PM Footwear?
              </h3>

              <ul className="mt-5 space-y-4 text-gray-300 text-sm">
                {[
                  "Dedicated B2B shoe upper job work.",
                  "Sports and casual footwear upper production.",
                  "Own machinery and manufacturing setup.",
                  "Monthly production capacity of 5,000–10,000 pairs.",
                  "Customer-focused business communication.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#D4AF37]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* RIGHT FORM */}
          <div className="bg-white p-6 md:p-10 shadow-sm">

            <span className="text-[#B18A20] uppercase tracking-[3px] text-xs font-bold">
              Send Your Enquiry
            </span>

            <h3 className="text-2xl md:text-3xl font-bold mt-3 mb-8">
              Let's Discuss Your Project
            </h3>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Company Name
                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Type of Requirement *
                </label>

                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 bg-white outline-none focus:border-[#D4AF37]"
                >
                  <option value="">Select your requirement</option>
                  <option value="Sports Shoe Upper Job Work">
                    Sports Shoe Upper Job Work
                  </option>
                  <option value="Casual Shoe Upper Job Work">
                    Casual Shoe Upper Job Work
                  </option>
                  <option value="Bulk Production">
                    Bulk Production
                  </option>
                  <option value="Manufacturing Partnership">
                    Manufacturing Partnership
                  </option>
                  <option value="Other Enquiry">
                    Other Enquiry
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Expected Quantity
                </label>

                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Example: 1000 pairs"
                  className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your design, material and production requirements..."
                  className="w-full border border-gray-300 px-4 py-3 outline-none resize-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#071B3B] text-white py-4 font-bold tracking-wide hover:bg-[#D4AF37] hover:text-[#071B3B] transition"
              >
                Submit Business Enquiry →
              </button>

              <p className="text-xs text-gray-400 text-center">
                Your information will be used to respond
                to your business enquiry.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="py-20 px-5">
        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-2 gap-10 items-center text-left">

            <div>
              <span className="text-[#B18A20] uppercase tracking-[4px] text-sm font-semibold">
                Find Us
              </span>

              <h2 className="text-3xl md:text-4xl font-bold mt-4">
                Visit PM Footwear
              </h2>

              <p className="text-gray-600 leading-8 mt-5">
                We are based in Delhi, India. Get in touch
                with us to discuss your shoe upper
                manufacturing requirements and arrange
                a business discussion.
              </p>

              <div className="flex gap-4 mt-7 items-start">
                <span className="text-2xl">📍</span>

                <div>
                  <h3 className="font-bold">Manufacturing Location</h3>
                  <p className="text-gray-500 mt-1">
                    Delhi, India
                  </p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Delhi%2C+India"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-8 bg-[#071B3B] text-white px-7 py-3 font-semibold hover:bg-[#D4AF37] hover:text-[#071B3B] transition"
              >
                View on Google Maps →
              </a>
            </div>

            <div className="h-[350px] md:h-[420px]">
              <iframe
                title="PM Footwear Delhi Location"
                src="https://www.google.com/maps?q=Delhi,India&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#071B3B] py-16 px-5">
        <div className="max-w-5xl mx-auto text-center">

          <span className="text-[#D4AF37] uppercase tracking-[4px] text-sm font-semibold">
            PM Footwear
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-white mt-5">
            Quality Work. Trusted Partnerships.
          </h2>

          <p className="text-gray-300 leading-8 mt-5">
            Let's create a strong manufacturing partnership
            for your next footwear project.
          </p>

          <Link
            to="/products"
            className="inline-block mt-8 bg-[#D4AF37] text-[#071B3B] px-9 py-4 font-bold hover:bg-white transition"
          >
            Explore Our Collection
          </Link>

        </div>
      </section>

    </main>
    </div>
  )
}
