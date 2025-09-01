// data.js

let data_products = [
  // Mobiles
  {
    id: 201,
    name: "iPhone 15 Pro",
    category: "phone",
    image: "https://m.media-amazon.com/images/I/81CgtwSII3L._AC_UY327_FMwebp_QL65_.jpg",
    new_price: 129999,
    old_price: 139999,
        short_description: "A professional-grade smartphone with a new Main camera, Always-On display, and Dynamic Island.",
    features: [
      "Dynamic Island",
      "Always-On Display",
      "Pro camera system (48MP Main)",
      "A17 Bionic chip",
      "Emergency SOS via satellite and Crash Detection"
    ]

  },
  {
    id: 202,
    name: "Samsung Galaxy S24 Ultra",
    category: "phone",
    image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY327_FMwebp_QL65_.jpg",
    new_price: 109999,
    old_price: 119999,
    short_description: "The ultimate smartphone for creators and gamers, featuring a revolutionary camera and integrated S Pen.",
    features: [
      "200MP camera with Epic Nightography",
      "Snapdragon 8 Gen 3 for Galaxy",
      "Integrated S Pen",
      "Dynamic AMOLED 2X Display with 120Hz refresh rate",
      "5000mAh battery"
    ]
  },
  {
    id: 203,
    name: "OnePlus 12R",
    category: "phone",
    image: "https://m.media-amazon.com/images/I/71xn9bCRfhL._AC_UY327_FMwebp_QL65_.jpg",
    new_price: 39999,
    old_price: 44999,
    short_description: "A powerful performance phone with a focus on speed, fast charging, and a fluid display.",
    features: [
      "Snapdragon 8 Gen 2 for Galaxy",
      "100W SuperVOOC fast charging",
      "50MP triple camera system",
      "120Hz Super Fluid AMOLED display",
      "5000mAh battery"
    ]
  },

  // Laptops
  {
    id: 204,
    name: "MacBook Air M2",
      category: "laptop",
    image: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UY327_FMwebp_QL65_.jpg",
    new_price: 104999,
    old_price: 114999,
     short_description: "A super-thin and lightweight laptop powered by the Apple M2 chip, offering incredible performance and efficiency.",
    features: [
      "Apple M2 chip",
      "Liquid Retina display",
      "Fanless design",
      "MagSafe 3 charging port",
      "Up to 18 hours of battery life"
    ]
  },
  {
    id: 205,
    name: "Dell XPS 13",
    category: "laptop",
    image: "https://th.bing.com/th/id/R.046552d55ffc9a6d00752729c2b61288?rik=kSsu4%2fU5PgKLAQ&riu=http%3a%2f%2fbenson.ph%2fcdn%2fshop%2fproducts%2fxs9320nt-xnb-shot-5-1-sl_17736ffe-5f73-4b36-ac0c-c7797b735c91.jpg%3fv%3d1674270544&ehk=zVx0ncMplkLD80cXf7m3SHb24IWbAloKCVaBkLn6k7s%3d&risl=&pid=ImgRaw&r=0",
    new_price: 89999,
    old_price: 99999,
     short_description: "An ultra-portable laptop with a stunning InfinityEdge display and premium design.",
    features: [
      "InfinityEdge display with Dolby Vision",
      "CNC-machined aluminum chassis",
      "Intel Core processors",
      "ExpressCharge technology",
      "Eyesafe technology"
    ]
  },
  {
    id: 206,
    name: "HP Pavilion Gaming",
    category: "laptop",
    image: "https://laptopmedia.com/wp-content/uploads/2019/11/1-62-e1588931885978.jpg",
    new_price: 64999,
    old_price: 69999,
    short_description: "A powerful and affordable gaming laptop with a large screen and efficient cooling.",
    features: [
      "AMD Ryzen or Intel Core processors",
      "NVIDIA GeForce GTX graphics",
      "15.6-inch Full HD display",
      "Dual fan system for enhanced cooling",
      "Backlit keyboard"
    ]
  },

  // Earphones
  {
    id: 207,
    name: "Apple AirPods Pro 2",
     category: "earphone",
    image: "https://m.media-amazon.com/images/I/61SUj2aKoEL._AC_UY327_FMwebp_QL65_.jpg",
    new_price: 24999,
    old_price: 28999,
     short_description: "The next generation of AirPods Pro, featuring up to 2x more Active Noise Cancellation.",
    features: [
      "H2 chip",
      "Active Noise Cancellation",
      "Adaptive Transparency",
      "Personalized Spatial Audio",
      "Touch Control for volume adjustment"
    ]
  },
  {
    id: 208,
    name: "Sony WF-1000XM5",
     category: "earphone",
    image: "https://cdn.mos.cms.futurecdn.net/sFuteXoyEXtBcmTNJTpuga.jpg",
    new_price: 19999,
    old_price: 22999,
    short_description: "Industry-leading noise-canceling earbuds with exceptional audio quality and a compact design.",
    features: [
      "Integrated Processor V2",
      "Dynamic Driver X",
      "Bone-conduction sensor for clear calls",
      "Speak-to-Chat function",
      "Qi wireless charging"
    ]
  },
  {
    id: 209,
    name: "Boat Airdopes 441",
    category: "earphone",
    image: "https://tse4.mm.bing.net/th/id/OIP.L6XzC9teCvzbxIbkB67qXAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 1999,
    old_price: 2999,
     short_description: "Stylish and affordable earbuds with a sporty design and secure fit for an active lifestyle.",
    features: [
      "IWP (Insta Wake N' Pair) Technology",
      "Up to 5 hours playback per charge",
      "IPX7 water and sweat resistance",
      "Type-C charging",
      "Dual microphones"
    ]
  },

  // Appliances
  {
    id: 210,
    name: "LG 7kg Washing Machine",
      category: "appliances",
    image: "https://tse4.mm.bing.net/th/id/OIP.v4OzlizMBV3XnzhXGuGmjQHaEv?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 27999,
    old_price: 30999,
     short_description: "A smart washing machine with a large capacity and a powerful motor for efficient cleaning.",
    features: [
      "7kg capacity",
      "Inverter Direct Drive Motor",
      "TurboWash technology",
      "SmartThinQ connectivity",
      "Steam wash function"
    ]
  },
  {
    id: 211,
    name: "Samsung 253L Refrigerator",
    category: "appliances",
    image: "https://samsungdigitalplaza.com/cdn/shop/files/Samsung_refrigerator_maldives_-_RT28A3021GS_IG_253L.jpg?v=1737598448&width=1100",
    new_price: 22999,
    old_price: 25999,
    short_description: "An energy-efficient refrigerator with a spacious design and digital inverter technology.",
    features: [
      "253L capacity",
      "Digital Inverter Technology",
      "Twin Cooling Plus",
      "Movable Ice Maker",
      "Toughened Glass Shelves"
    ]
  },
  {
    id: 212,
    name: "Philips Air Fryer",
    category: "appliances",
    image: "https://cdn.shopify.com/s/files/1/2505/5340/products/15794238195e24184b194cb_1024x1024@2x.jpg?v=1585653083",
    new_price: 7999,
    old_price: 9999,
    short_description: "A healthy way to fry, bake, roast, and grill your favorite foods with little to no oil.",
    features: [
      "Rapid Air Technology",
      "Adjustable temperature control",
      "Dishwasher-safe parts",
      "Digital display",
      "Keep Warm function"
    ]
  },
];

export default data_products;
