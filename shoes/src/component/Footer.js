import React from 'react'
import { Link } from 'react-router-dom'
const quickLink= [
  {
    label:'Home',
    link:'/'
  },
  {
     label:'About Us',
    link:'about'
  },
  {
     label:'Our Products',
    link:'product'
  },
  {
     label:'Manufacturing',
    link:'manufacturing'
  },
  {
     label:'Contact',
    link:'contact'
  },
  
]



export default function Footer() {
  return (
     <footer className="bg-[f7f7f7] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold tracking-wider">
             <img src='logo-pm.png' alt='PM Footwear' width={150}/>
            </h2>

            <p className="text-gray-400 text-sm leading-7 mt-6 text-left">
              Your trusted partner for premium shoe upper
              job work. We specialize in sports and casual
              shoe upper manufacturing for footwear brands
              and manufacturers.
            </p>

            {/* <div className="flex gap-3 mt-7">
              {[].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 flex items-center justify-center
                    border border-gray-700 rounded-full
                    hover:bg-yellow-500 hover:text-[#07182d]
                    hover:border-yellow-500 transition duration-300"
                  >
                    <Icon size={15} />
                  </a>
                )
              )}
            </div> */}
          </div>

          {/* Quick Links */}
          <div className='text-left'>
            <h3 className="text-lg font-bold mb-7 text-[#10243B]">
              Quick Links
              <span className="block w-10 h-1 bg-yellow-500 mt-3"></span>
            </h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              {quickLink.map(
                (item) => (
                  <li key={item}>
                   <Link to={item.link}>
                     → {item.label}
                   </Link>
                    
                   
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div className='text-left'>
            <h3 className="text-lg font-bold mb-7 text-[#10243B]">
              Our Expertise
              <span className="block w-10 h-1 bg-yellow-500 mt-3"></span>
            </h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              {[
                "Sports Shoe Upper Job Work",
                "Casual Shoe Upper Job Work",
                "Shoe Upper Stitching",
                "Custom Upper Manufacturing",
                "Bulk Production Orders",
              ].map((item) => (
                <li key={item}>
                 
                    → {item}
                  
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className='text-left'>
            <h3 className="text-lg font-bold mb-7 text-[#10243B]">
              Get In Touch
              <span className="block w-10 h-1 bg-yellow-500 mt-3"></span>
            </h3>

            <ul className="space-y-5 text-sm text-gray-400">
              <li className="flex gap-4">
                {/* <FaMapMarkerAlt className="text-yellow-500 mt-1 shrink-0" /> */}
                <span>
                  Delhi, India
                  <br />
                  Shoe Upper Manufacturing Unit
                </span>
              </li>

              <li className="flex gap-4">
                {/* <FaPhoneAlt className="text-yellow-500 shrink-0" /> */}
                <span>+91 8586851990</span>
              </li>

              <li className="flex gap-4">
                {/* <FaEnvelope className="text-yellow-500 shrink-0" /> */}
                <span>info@pmfootwear.com</span>
              </li>
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 mt-7
              bg-yellow-500 text-[#07182d] px-6 py-3
              font-bold text-sm hover:bg-white transition"
            >
              {/* Get A Quote <FaArrowRight /> */}
            </a>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 bg-[#10243B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6
        flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-white/90 text-xs text-center">
            © {new Date().getFullYear()} PM Footwear. All Rights Reserved.
          </p>

          {/* <div className="flex gap-6 text-xs text-white/90">
            <a href="#" className="hover:text-yellow-500">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-yellow-500">
              Terms & Conditions
            </a>
          </div> */}

          <p className="text-white/90 text-xs">
            Designed for Manufacturing Excellence.
          </p>

        </div>
      </div>

    </footer>
  )
}
