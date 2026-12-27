import React from 'react'
import shoesList from '../data/shoeUpperProducts'
import { Link } from 'react-router-dom'

export default function Product() {
  

  return (
    // <div>     
    //   <h1>Product pages</h1>
    // </div>
     <section className="bg-[#F5F6F8] py-16">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="text-sm font-bold uppercase tracking-widest text-[#C49A35]">
            PM Footwear Collection
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#071B3B] mt-3">
            Our Shoe Upper Designs
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore our shoe upper manufacturing collection,
            developed for sports and casual footwear brands.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {shoesList.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group"
            >

              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />

                <span className="absolute top-4 left-4 bg-[#071B3B] text-white text-xs px-3 py-2 rounded">
                  {product.category}
                </span>
              </div>

              {/* Product Information */}
              <div className="p-5">

                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-[#C49A35]">
                    {product.code}
                  </span>

                  <span className="text-xs text-gray-500">
                    {product.material}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#071B3B]">
                  {product.name}
                </h3>

                <p className="text-gray-600 text-sm mt-3 leading-6">
                  {product.description}
                </p>

                {/* Colours */}
                <div className="mt-4">
                  <p className="text-sm font-semibold text-gray-800">
                    Available Colours
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {product.colors.map((color) => (
                      <span
                        key={color}
                        className="text-xs bg-gray-100 px-3 py-1.5 rounded-full text-gray-600"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Details Button */}
                {/* <button
                  onClick={() =>
                    window.location.href = `/product/${product.code}`
                  }
                  className="w-full mt-6 bg-[#071B3B] text-white py-3 rounded-md font-semibold hover:bg-[#C49A35] hover:text-[#071B3B] transition"
                >
                  View Product Details →
                </button> */}
                <Link
  to={`/product/${product.code}`}
  className="block w-full mt-6 bg-[#071B3B] text-white text-center py-3 rounded-md font-semibold hover:bg-[#C49A35] hover:text-[#071B3B] transition"
>
  View Product Details → {product.code}
</Link>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}
