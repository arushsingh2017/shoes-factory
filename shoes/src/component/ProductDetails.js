import React, { useState } from 'react'
import { Link } from "react-router-dom";


export default function ProductDetails({product }) {
     const [activeImage, setActiveImage] = useState(
    product.images[0]
  );

  const [quantity, setQuantity] = useState("");

  const whatsappNumber = "91XXXXXXXXXX";

  const message = `Hello PM Footwear,

I am interested in your shoe upper design.

Product: ${product.name}
Design Code: ${product.code}
Category: ${product.category}
Material: ${product.material}
Quantity: ${quantity || "Please discuss"}

Please share more details and your quotation.

Thank you.`;

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  return (
    <div>
       <main className="bg-white">

      {/* Breadcrumb */}
      <div className="bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <nav className="flex flex-wrap gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-[#C49A35]">
              Home
            </Link>

            <span>/</span>

            <Link to="/products" className="hover:text-[#C49A35]">
              Products
            </Link>

            <span>/</span>

            <span className="text-[#071B3B] font-semibold">
              {product.code}
            </span>
          </nav>
        </div>
      </div>

      {/* Product Main Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Product Gallery */}
            <div>

              <div className="bg-[#F5F6F8] rounded-xl overflow-hidden">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-[350px] md:h-[520px] object-cover"
                />
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 gap-4 mt-4">

                {product.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    className={`overflow-hidden rounded-lg border-2 ${
                      activeImage === image
                        ? "border-[#C49A35]"
                        : "border-transparent"
                    }`}
                    aria-label={`View product image ${index + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-24 object-cover"
                    />
                  </button>
                ))}

              </div>
            </div>

            {/* Product Information */}
            <div>

              <span className="inline-block bg-[#F5C542]/20 text-[#8B681A] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                {product.category} Collection
              </span>

              <p className="text-[#C49A35] font-bold tracking-widest mt-6 text-sm">
                DESIGN CODE: {product.code}
              </p>

              <h1 className="text-3xl md:text-4xl font-extrabold text-[#071B3B] mt-3 leading-tight">
                {product.name}
              </h1>

              <p className="text-gray-600 leading-7 mt-5">
                {product.description}
              </p>

              {/* Specifications */}
              <div className="border-y border-gray-200 my-8 py-6">

                <h3 className="font-bold text-xl text-[#071B3B] mb-5">
                  Product Specifications
                </h3>

                <div className="grid grid-cols-2 gap-y-5 gap-x-4">

                  <div>
                    <p className="text-xs text-gray-500 uppercase">
                      Category
                    </p>
                    <p className="font-semibold text-gray-800 mt-1">
                      {product.category}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 uppercase">
                      Material
                    </p>
                    <p className="font-semibold text-gray-800 mt-1">
                      {product.material}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 uppercase">
                      Construction
                    </p>
                    <p className="font-semibold text-gray-800 mt-1">
                      {product.construction}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 uppercase">
                      Customization
                    </p>
                    <p className="font-semibold text-gray-800 mt-1">
                      {product.customization ? "Available" : "Not Available"}
                    </p>
                  </div>

                </div>
              </div>

              {/* Available Colors */}
              <div className="mb-7">
                <h3 className="font-bold text-[#071B3B] mb-3">
                  Available Colours
                </h3>

                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="px-4 py-2 bg-gray-100 rounded-md text-sm text-gray-700"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div className="mb-7">
                <h3 className="font-bold text-[#071B3B] mb-3">
                  Suitable Applications
                </h3>

                <div className="flex flex-wrap gap-2">
                  {product.applications.map((item) => (
                    <span
                      key={item}
                      className="border border-gray-200 px-3 py-2 rounded-md text-sm text-gray-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-5">
                <label className="block font-semibold text-[#071B3B] mb-2">
                  Expected Order Quantity
                </label>

                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity in pairs"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#C49A35]"
                />
              </div>

              {/* Enquiry Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center bg-[#071B3B] text-white py-4 px-5 rounded-md font-bold hover:bg-[#C49A35] hover:text-[#071B3B] transition"
                >
                  Enquire on WhatsApp
                </a>

                <Link
                  to="/contact"
                  className="flex-1 text-center border-2 border-[#071B3B] text-[#071B3B] py-4 px-5 rounded-md font-bold hover:bg-[#071B3B] hover:text-white transition"
                >
                  Request Quotation
                </Link>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Features */}
      <section className="bg-[#F5F6F8] py-14">
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-2xl md:text-3xl font-bold text-[#071B3B] mb-8">
            Product Features & Construction
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="bg-white p-7 rounded-xl">
              <h3 className="font-bold text-xl text-[#071B3B] mb-5">
                Manufacturing Features
              </h3>

              <ul className="space-y-3">
                {product.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-gray-600">
                    <span className="text-[#C49A35] font-bold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-7 rounded-xl">
              <h3 className="font-bold text-xl text-[#071B3B] mb-5">
                Construction Details
              </h3>

              <p className="text-gray-600 leading-7">
                {product.construction}
              </p>

              <p className="text-gray-600 leading-7 mt-4">
                Our team can discuss material selection, colour combinations
                and production requirements according to your approved design.
              </p>
            </div>

          </div>
        </div>
      </section>

    </main>
    </div>
  )
}
