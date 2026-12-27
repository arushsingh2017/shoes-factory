
const shoeUpperProducts = [
  {
    id: 1,
    code: "PM-001",
    name: "Sports Mesh Upper",
    category: "Sports",
    material: "Engineered Mesh",
    colors: ["Black", "Grey", "Navy Blue1"],
    description:
      "Lightweight sports shoe upper designed with breathable mesh material and precision stitching.",
    construction: "Mesh panels with reinforced stitching",
    applications: ["Running Shoes", "Training Shoes", "Sports Shoes"],
    features: [
      "Breathable construction",
      "Lightweight material",
      "Reinforced stitching",
      "Custom colour options"
    ],
    customization: true,
    images: [
      "/images/casual-upper-1.jpg",
      "/images/casual-upper-1.jpg",
      "/images/casual-upper-1.jpg"
    ]
  },
  {
    id: 2,
    code: "PM-002",
    name: "Casual Textile Upper",
    category: "Casual",
    material: "Textile Fabric",
    colors: ["White", "Black", "Beige"],
    description:
      "Comfortable textile shoe upper suitable for everyday casual footwear.",
    construction: "Multi-panel textile stitching",
    applications: ["Casual Shoes", "Lifestyle Shoes"],
    features: [
      "Soft textile material",
      "Clean finishing",
      "Flexible construction",
      "Multiple colour options"
    ],
    customization: true,
    images: [
      "/images/finishing.png",
      "/images/finishing.png",
      "/images/pm-002-top.jpg"
    ]
  },
  {
    id: 3,
    code: "PM-003",
    name: "Knitted Running Upper",
    category: "Knit",
    material: "Knitted Fabric",
    colors: ["Black", "Blue", "Grey"],
    description:
      "Knitted shoe upper designed for flexible and comfortable running footwear.",
    construction: "Knitted textile upper construction",
    applications: ["Running Shoes", "Athletic Shoes"],
    features: [
      "Flexible construction",
      "Lightweight design",
      "Comfortable fit",
      "Custom patterns"
    ],
    customization: true,
    images: [
      "/images/inspection.jpg",
      "/images/pm-003-side.jpg",
      "/images/pm-003-top.jpg"
    ]
  },
  {
    id: 4,
    code: "PM-004",
    name: "Synthetic Leather Upper",
    category: "Synthetic",
    material: "Synthetic Leather / PU",
    colors: ["Black", "White", "Brown"],
    description:
      "Synthetic leather shoe upper with a structured appearance and detailed panel finishing.",
    construction: "Cutting and stitched panel construction",
    applications: ["Casual Shoes", "Lifestyle Sneakers"],
    features: [
      "Structured appearance",
      "Detailed stitching",
      "Panel reinforcement",
      "Custom finishing"
    ],
    customization: true,
    images: [
      "/images/manufacturing.jpg",
      "/images/pm-004-side.jpg",
      "/images/pm-004-top.jpg"
    ]
  },
  {
    id: 5,
    code: "PM-005",
    name: "Training Shoe Upper",
    category: "Sports",
    material: "Mesh and Synthetic",
    colors: ["Black", "Red", "Grey"],
    description:
      "Sports training shoe upper combining mesh panels and synthetic overlays.",
    construction: "Multi-material stitched construction",
    applications: ["Gym Shoes", "Training Shoes"],
    features: [
      "Multi-panel construction",
      "Reinforced overlays",
      "Breathable mesh",
      "Custom colour combinations"
    ],
    customization: true,
    images: [
      "/images/shoose-upper-job-work.png",
      "/images/pm-005-side.jpg",
      "/images/pm-005-top.jpg"
    ]
  },
  {
    id: 6,
    code: "PM-006",
    name: "Casual Sneaker Upper",
    category: "Casual",
    material: "Mesh and Textile",
    colors: ["White", "Grey", "Navy Blue"],
    description:
      "Modern casual sneaker upper with a combination of textile and mesh materials.",
    construction: "Multi-layer stitched panels",
    applications: ["Casual Sneakers", "Daily Wear Shoes"],
    features: [
      "Modern panel design",
      "Textile combination",
      "Clean stitching",
      "Custom branding options"
    ],
    customization: true,
    images: [
      "/images/sports-upper-1.jpg",
      "/images/pm-006-side.jpg",
      "/images/pm-006-top.jpg"
    ]
  },
  {
    id: 7,
    code: "PM-007",
    name: "Breathable Mesh Upper",
    category: "Mesh",
    material: "Air Mesh",
    colors: ["Black", "White", "Blue"],
    description:
      "Breathable mesh upper designed for lightweight sports and active footwear.",
    construction: "Mesh cutting and stitching",
    applications: ["Running Shoes", "Sports Footwear"],
    features: [
      "Air mesh construction",
      "Lightweight design",
      "Breathable panels",
      "Custom colour options"
    ],
    customization: true,
    images: [
      "/images/pm-007-front.jpg",
      "/images/pm-007-side.jpg",
      "/images/pm-007-top.jpg"
    ]
  },
  {
    id: 8,
    code: "PM-008",
    name: "Multi-Panel Sports Upper",
    category: "Sports",
    material: "Mesh and Synthetic",
    colors: ["Black", "Orange", "Grey"],
    description:
      "Multi-panel sports upper with contrast material sections and detailed stitching.",
    construction: "Multi-panel stitched construction",
    applications: ["Sports Shoes", "Training Footwear"],
    features: [
      "Multiple material panels",
      "Reinforced stitching",
      "Contrast colour design",
      "Custom patterns"
    ],
    customization: true,
    images: [
      "/images/pm-008-front.jpg",
      "/images/pm-008-side.jpg",
      "/images/pm-008-top.jpg"
    ]
  },
  {
    id: 9,
    code: "PM-009",
    name: "Lightweight Casual Upper",
    category: "Casual",
    material: "Textile and Mesh",
    colors: ["Grey", "White", "Black"],
    description:
      "Lightweight casual shoe upper with comfortable textile construction and clean finishing.",
    construction: "Textile panel stitching",
    applications: ["Casual Shoes", "Lifestyle Footwear"],
    features: [
      "Lightweight construction",
      "Textile panels",
      "Fine stitching",
      "Custom colour options"
    ],
    customization: true,
    images: [
      "/images/pm-009-front.jpg",
      "/images/pm-009-side.jpg",
      "/images/pm-009-top.jpg"
    ]
  },
  {
    id: 10,
    code: "PM-010",
    name: "Customized Designer Upper",
    category: "Customized",
    material: "As Per Requirement",
    colors: ["Custom Colours"],
    description:
      "Customized shoe upper manufactured according to the footwear brand's design and specifications.",
    construction: "As per approved sample",
    applications: ["Sports Shoes", "Casual Shoes"],
    features: [
      "Custom design development",
      "Material selection",
      "Brand-specific requirements",
      "Custom colour combinations"
    ],
    customization: true,
    images: [
      "/images/pm-010-front.jpg",
      "/images/pm-010-side.jpg",
      "/images/pm-010-top.jpg"
    ]
  }
];

export default shoeUpperProducts;
