import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
const galleryItems = [
  {
    id: 1,
    title: "Sports Shoe Upper",
    category: "Sports",
    image: "/images/22.jpg",
  },
  {
    id: 2,
    title: "Casual Shoe Upper",
    category: "Casual",
    image: "/images/casual-upper-1.jpg",
  },
  {
    id: 3,
    title: "Stitching & Assembly",
    category: "Production",
    image: "/images/stitching.jpg",
  },
  {
    id: 4,
    title: "Manufacturing Process",
    category: "Production",
    image: "/images/manufacturing.jpg",
  },
  {
    id: 5,
    title: "Shoe Upper Finishing",
    category: "Quality",
    image: "/images/finishing.png",
  },
  {
    id: 6,
    title: "Quality Inspection",
    category: "Quality",
    image: "/images/inspection.jpg",
  },
];

const categories = [
  "All",
  "Sports",
  "Casual",
  "Production",
  "Quality",
];

export default function Gallary() {
      const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );
  return (
    <section className="bg-[#071426] px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D6A84F] ">
              Inside PM Footwear
            </span>

            <h2 className="mt-5 text-4xl font-black uppercase text-white sm:text-5xl lg:text-5xl">
              Our Work.
              <span className=" text-[#D6A84F]">
                &nbsp; Our Craft.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
              Explore our manufacturing capabilities,
              shoe upper designs and production activities.
            </p>
          </div>

          <span className="text-sm font-semibold uppercase tracking-widest text-slate-400">
            01 — 06 / Gallery
          </span>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`border px-5 py-3 text-xs font-bold uppercase tracking-wider transition ${
                activeCategory === category
                  ? "border-[#D6A84F] bg-[#D6A84F] text-[#071426]"
                  : "border-white/20 text-slate-300 hover:border-[#D6A84F] hover:text-[#D6A84F]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {filteredItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className={`group relative block w-full overflow-hidden bg-[#10243B] text-left ${
                index === 0 && activeCategory === "All"
                  ? "sm:col-span-2 sm:row-span-2"
                  : ""
              }`}
            >
              <div className="relative h-72 sm:h-80 lg:h-96">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-transparent opacity-90" />

                <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6">

                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#D6A84F]">
                      {item.category}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D6A84F] text-[#D6A84F] transition group-hover:bg-[#D6A84F] group-hover:text-[#071426]">
                    <ArrowUpRight size={21} />
                  </div>

                </div>
              </div>
            </button>
          ))}

        </div>

      

      </div>

      {/* Image Preview */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-5"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 text-white hover:text-[#D6A84F]"
            aria-label="Close image preview"
          >
            <X size={32} />
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            className="max-h-[85vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </section>
  )
}
