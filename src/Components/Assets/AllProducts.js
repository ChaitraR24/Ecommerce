// all_product.js

const all_product = [
  // ---------------- Phones ----------------
  {
    id: 1,
    name: "iPhone 14 Pro",
    category: "phone",
    image: "https://media.extra.com/s/aurora/100322230_800/Apple-iPhone-14-Pro-Max%2C-5G%2C-128GB%2C-Space-Black?locale=en-GB,en-*,*",
    new_price: 115000,
    old_price: 120000,
    short_description: "A professional-grade smartphone with a new Main camera, Always-On display, and Dynamic Island.",
   features: [
   "Dynamic Island",
   "Always-On Display",
   "Pro camera system (48MP Main)",
   "A16 Bionic chip",
   "Emergency SOS via satellite and Crash Detection"
]
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    category: "phone",
    image: "https://dam.ee.co.uk/image/786263124743/image_iogjt5bjhp05ja8vv226v17b7q/-S1568x1568-FWEBP",
    new_price: 98000,
    old_price: 105000,
    short_description: "The ultimate smartphone for creators and gamers, featuring a revolutionary camera and integrated S Pen.",
    features: [
    "200MP camera with Epic Nightography",
    "Snapdragon 8 Gen 2 for Galaxy",
    "Integrated S Pen",
    "Dynamic AMOLED 2X Display with 120Hz refresh rate",
    "5000mAh battery"
]

  },
  {
    id: 3,
    name: "OnePlus 11R",
    category: "phone",
    image: "https://oasis.opstatics.com/content/dam/oasis/page/2023/in/product/11r/11r-red.png",
    new_price: 45000,
    old_price: 50000,
    short_description: "A powerful performance phone with a focus on speed, fast charging, and a fluid display.",
    features: [
    "Snapdragon 8+ Gen 1",
    "100W SuperVOOC fast charging",
    "50MP triple camera system",
    "120Hz Super Fluid AMOLED display",
    "5000mAh battery"
]
  },
  {
    id: 4,
    name: "Google Pixel 7 Pro",
    category: "phone",
    image: "https://phonesdata.com/files/models/Google-Pixel-7-Pro-929.jpg",
    new_price: 80000,
    old_price: 85000,
    short_description: "Google's most advanced phone with a sophisticated design and powerful Google Tensor G2 chip.",
    features: [
    "Google Tensor G2 chip",
    "Pro-level triple camera system with Cinematic Blur",
    "Adaptive Battery",
    "Titan M2 security chip",
    "Face Unlock and Fingerprint Unlock"
]
  },
  {
    id: 5,
    name: "Realme GT Neo 3",
    category: "phone",
    image: "https://image01.realme.net/general/20240129/1706494967849616f782ff05b451190a3cd6580d71ff1.jpg",
    new_price: 32000,
    old_price: 35000,
    short_description: "A stylish phone for performance enthusiasts, featuring an ultra-fast charging speed and a racing stripe design.",
    features: [
    "Dimensity 8100 5G processor",
    "150W UltraDart Charge",
    "50MP Sony IMX766 OIS camera",
    "120Hz AMOLED display",
    "Racing Stripe Design"
]
  },
  {
    id: 6,
    name: "Redmi Note 12 Pro+",
    category: "phone",
    image: "https://tse2.mm.bing.net/th/id/OIP.cCt0-2nJTtVweUSPQ-kF3AHaJH?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 28000,
    old_price: 30000,
    short_description: "A budget-friendly smartphone with a high-resolution camera and smooth display.",
    features: [
    "200MP main camera",
    "Dimensity 1080 processor",
    "120Hz Pro-AMOLED display",
    "120W HyperCharge",
    "5000mAh battery"    
]
  },
  {
    id: 7,
    name: "iQOO Neo 7",
    category: "phone",
    image: "https://priceinto.com/images/Vivo-iQOO-Neo-10.jpg",
    new_price: 31000,
    old_price: 34000,
    short_description: "A powerful gaming phone with a focus on performance and a large, immersive display.",
    features: [
    "Dimensity 8200 5G processor",
    "120W FlashCharge",
    "6.78-inch AMOLED display with 120Hz refresh rate",
    "50MP OIS camera",
    "Dual Stereo Speakers"
]
  },
  {
    id: 8,
    name: "Vivo X90 Pro",
    category: "phone",
    image: "https://tse3.mm.bing.net/th/id/OIP.LQ8Sryw2OFH43PLcB9X2bgHaHl?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 74000,
    old_price: 78000,
    short_description: "A flagship smartphone with a professional-grade camera system co-engineered with Zeiss.",
    features: [
    "Zeiss 1-inch sensor camera",
    "Dimensity 9200 processor",
    "Vivo V2 chip for imaging",
    "120W FlashCharge",
    "IP68 water and dust resistance"
]
  },    
  {
    id: 9,
    name: "Oppo Reno 10 Pro+",
    category: "phone",
    image: "https://cdn.smart-gsm.com/img/picture/big/oppo-reno-10-pro-plus.jpg",
    new_price: 55000,
    old_price: 60000,
    short_description: "A portrait expert phone with a periscope telephoto lens and an eye-catching design.",
    features: [
    "Snapdragon 8+ Gen 1 processor",
    "Periscope Telephoto Portrait Camera",
    "100W SuperVOOC Flash Charge",
    "Curved AMOLED display with 120Hz refresh rate",
    "ColorOS 13"
]
  },
  {
    id: 10,
    name: "Nothing Phone 2",
    category: "phone",
    image: "https://www.lowyat.net/wp-content/uploads/2023/07/Nothing-Phone-2-now-official-4.jpg",
    new_price: 42000,
    old_price: 45000,
    short_description: "A uniquely designed smartphone with a transparent back and signature Glyph Interface.",
    features: [
    "Glyph Interface",
    "Snapdragon 8+ Gen 1",
    "50MP dual camera system",
    "120Hz Flexible LTPO AMOLED Display",
    "Nothing OS 2.0"
]
  },
  {
    id: 11,
    name: "Asus ROG Phone 7",
    category: "phone",
    image: "https://m-cdn.phonearena.com/images/articles/400612-image/ROG-Phone-7-Group-Photo-06.jpg",
    new_price: 70000,
    old_price: 75000,
    short_description: "The ultimate gaming phone, engineered for high-performance mobile gaming with advanced cooling.",
    features: [
    "Snapdragon 8 Gen 2",
    "6000mAh battery with 65W fast charging",
    "AirTrigger ultrasonic controls",
    "GameCool 7 cooling system",
    "165Hz AMOLED display"
]
  },
  {
    id: 12,
    name: "Poco F5 Pro",
    category: "phone",
    image: "https://tse3.mm.bing.net/th/id/OIP.thxALydwTboHyl2NBr9i6wHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 36000,
    old_price: 39000,
    short_description: "A performance-focused phone for gamers and power users, offering flagship-level features at a competitive price.",
    features: [
    "Snapdragon 8+ Gen 1",
    "6.67-inch WQHD+ AMOLED display",    
    "67W wired turbo charging",
    "64MP triple camera with OIS",
    "5160mAh battery"
]
  },

  // ---------------- Laptops ----------------
  {
    id: 13,
    name: "MacBook Air M2",
    category: "laptop",
    image: "https://helios-i.mashable.com/imagery/reviews/01zX1m0ubbln5yGa4bf7w2D/images-2.fill.size_800x450.v1661357573.jpg",
    new_price: 125000,
    old_price: 135000,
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
    id: 14,
    name: "Dell XPS 13",
    category: "laptop",
    image: "https://eftm.com/wp-content/uploads/2018/01/XPS-13-silver-1-e1515575602366.jpg",
    new_price: 110000,
    old_price: 120000,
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
    id: 15,
    name: "HP Spectre x360",
    category: "laptop",
    image: "https://i1.wp.com/witchdoctor.co.nz/wp-content/uploads/2019/08/HP-SPectre-x360-1.jpg?ssl=1",
    new_price: 98000,
    old_price: 105000,
    short_description: "A versatile 2-in-1 convertible laptop with a beautiful design and powerful performance.",
    features: [
    "360-degree hinge",
    "OLED display option",
    "HP Fast Charge",
    "Thunderbolt 4 ports",
    "Enhanced security features"
]
  },
  {
    id: 16,
    name: "Asus ROG Zephyrus G14",
    category: "laptop",
    image: "https://www.lbtechreviews.com/wp-content/uploads/2020/08/Zephyrus-G14_3.jpg",
    new_price: 140000,
    old_price: 150000,
    short_description: "A powerful and portable gaming laptop with a stunning display and excellent battery life.",
    features: [
    "AMD Ryzen™ 9 Processor",
    "NVIDIA® GeForce RTX™ Laptop GPU",
    "ROG Nebula Display with 120Hz refresh rate",
    "Liquid Metal thermal compound",
    "Anime Matrix™ LED display"    
]
  },
  {
    id: 17,
    name: "Lenovo Legion 5 Pro",
    category: "laptop",
    image: "https://citycenter.jo/image/cache/catalog/072022/leg20222-1200x1200.jpg",
    new_price: 120000,
    old_price: 128000,
    short_description: "A high-performance gaming laptop with a QHD display and efficient cooling system.",
    features: [
    "AMD Ryzen or Intel Core processors",
    "QHD (2560x1600) display with 165Hz refresh rate",
    "Legion Coldfront 4.0 cooling",
    "Up to NVIDIA GeForce RTX 3070 Ti",
    "Nahimic 3D Audio"
]
  },
  {
    id: 18,
    name: "Acer Predator Helios 300",
    category: "laptop",
    image: "https://tse4.mm.bing.net/th/id/OIP.mcVQhKhYMzboAJJ_b1lH7gHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 95000,
    old_price: 105000,
    short_description: "A gaming powerhouse designed for serious gamers, with high-end specs and a customizable RGB keyboard.",
    features: [
    "Intel Core i7/i9 processors",
    "NVIDIA GeForce RTX graphics",
    "AeroBlade™ 3D Fan Technology",
    "Customizable 4-zone RGB keyboard",    
    "15.6-inch or 17.3-inch display"
]
  },
  {
    id: 19,
    name: "MSI Katana GF66",
    category: "laptop",
    image: "https://tse4.mm.bing.net/th/id/OIP.C0sKsihRVkNZzVQkSp1vrQHaFI?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 85000,
    old_price: 92000,
    short_description: "A sharp and reliable gaming laptop with a powerful processor and dedicated graphics.",
    features: [
    "Intel Core i7 processor",
    "NVIDIA GeForce RTX graphics",
    "144Hz IPS-Level display",
    "Cooler Boost 5 cooling solution",
    "Red keyboard backlight"
]
  },    
  {
    id: 20,
    name: "Microsoft Surface Laptop 5",
    category: "laptop",
    image: "https://tse4.mm.bing.net/th/id/OIP.4sFjqZYxUMsDcm5UNcMvyAHaGe?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 130000,
    old_price: 140000,
    short_description: "A premium laptop with a sleek design and optimized for Windows 11.",
    features: [
    "Intel Core i7 processor",
    "PixelSense touchscreen display",
    "Thunderbolt 4 port",
    "Omnisonic speakers with Dolby Atmos",
    "Up to 18 hours of battery life"    
]
  },
  {
    id: 21,
    name: "LG Gram 16",
    category: "laptop",
    image: "https://www.lg.com/content/dam/channel/wcms/uk/16z90s-g/gallery/gram-16z90s-b-gallery-03-2010.jpg/_jcr_content/renditions/thum-1600x1062.jpeg",
    new_price: 115000,
    old_price: 125000,
    short_description: "An incredibly lightweight laptop with a large screen and long battery life.",
    features: [
    "Intel Evo Platform",
    "16-inch WQXGA (2560x1600) IPS display",
    "Magnesium alloy body",
    "Up to 22 hours of battery life",
    "DTS:X Ultra audio"
]
  },    
  {
    id: 22,
    name: "Samsung Galaxy Book 3 Pro",
    category: "laptop",
    image: "https://dam.which.co.uk/IC19565-0572-00-front-800x600.jpg",
    new_price: 118000,
    old_price: 126000,
    short_description: "A stylish and powerful laptop with a Super AMOLED display and seamless integration with the Galaxy ecosystem.",
    features: [
    "Dynamic AMOLED 2X display",
    "Intel Evo Platform",
    "Galaxy ecosystem connectivity",    
    "Studio Mode for video calls",
    "Lightweight and thin design"
]
  },
  {
    id: 23,
    name: "Razer Blade 15",
    category: "laptop",
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6411/6411700cv3d.jpg",
    new_price: 150000,
    old_price: 160000,
    short_description: "A premium gaming laptop with a sleek, minimalist design and top-tier components.",
    features: [
    "CNC aluminum chassis",
    "Intel Core i7/i9 processors",
    "NVIDIA GeForce RTX graphics",
    "Vapor Chamber cooling",
    "Razer Chroma RGB keyboard"
]
  },
  {
    id: 24,
    name: "Apple MacBook Pro M3",
    category: "laptop",
    image: "https://cpuninja.com/wp-content/uploads/2022/12/Apple-Macbook.jpg",
    new_price: 180000,
    old_price: 190000,
    short_description: "A professional laptop with unparalleled performance and battery life, powered by the M3 chip.",
    features: [
    "Apple M3 chip",
    "Liquid Retina XDR display",
    "1080p FaceTime HD camera",
    "Studio-quality three-mic array",
    "Up to 22 hours of battery life"
]
  },

  // ---------------- Earphones ----------------
  {
    id: 25,
    name: "Apple AirPods Pro 2",
    category: "earphone",
    image: "https://tse1.mm.bing.net/th/id/OIP.134VJ44OStJo8DrF8-JnyAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 22000,
    old_price: 24000,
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
    id: 26,
    name: "Sony WF-1000XM4",
    category: "earphone",
    image: "https://i.ebayimg.com/images/g/cjsAAOSwnn5jn~h-/s-l1600.jpg",
    new_price: 19000,
    old_price: 21000,
    short_description: "Industry-leading noise-canceling earbuds with exceptional audio quality.",
    features: [
    "Integrated Processor V1",
    "LDAC codec support",
    "Bone-conduction sensor",
    "Speak-to-Chat function",
    "Qi wireless charging"
]    
  },
  {
    id: 27,
    name: "Samsung Galaxy Buds2 Pro",
    category: "earphone",
    image: "https://tse1.mm.bing.net/th/id/OIP.TPCATzlqx7bVtWeBbYKcbQHaHa?w=600&h=600&rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 16000,
    old_price: 18000,
    short_description: "High-fidelity audio earbuds with seamless connectivity to the Samsung Galaxy ecosystem.",
    features: [
    "24-bit Hi-Fi audio",
    "Intelligent Active Noise Cancellation",
    "Auto Switch",
    "360 Audio",
    "IPX7 water resistance"
]
  },
  {
    id: 28,
    name: "JBL Tune 230NC",
    category: "earphone",
    image: "https://tse1.mm.bing.net/th/id/OIP.4HwtlHXBeEmpdncu1m8_2gAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 8000,
    old_price: 10000,
    short_description: "Affordable noise-canceling earbuds with powerful JBL Pure Bass sound.",
    features: [
    "Active Noise Cancelling",
    "JBL Pure Bass Sound",
    "40 hours of battery life with case",
    "IPX4 water and sweat resistance",
    "Dual Connect + Sync"
]
    
  },
  {
    id: 29,
    name: "OnePlus Buds Pro 2",
    category: "earphone",
    image: "https://tse1.mm.bing.net/th/id/OIP.cax9lpncHVMXEMo6rfeW_QAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 12000,
    old_price: 14000,
    short_description: "Premium earbuds with a co-developed audio system from Dynaudio.",
    features: [
    "Dual Dynamic Drivers",
    "Spatial Audio",
    "48dB Adaptive Noise Cancellation",
    "39 hours of battery life with case",
    "IP55 water and dust resistance"
]
  },
  {
    id: 30,
    name: "Realme Buds Air 3",
    category: "earphone",
    image: "https://tse2.mm.bing.net/th/id/OIP.bQvgqj7q36R8BCqemlaXKQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 7000,
    old_price: 8500,
    short_description: "Budget-friendly earbuds with Active Noise Cancellation and long battery life.",
    features: [
    "42dB Active Noise Cancellation",
    "Transparency Mode",
    "30 hours of total playback",
    "IPX5 water resistance",
    "88ms Super Low Latency"
]
  },
  {
    id: 31,
    name: "Boat Airdopes 441",
    category: "earphone",
    image: "https://tse4.mm.bing.net/th/id/OIP.eGIT7xQXSlajynq7RXF9MgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 3500,
    old_price: 5000,
    short_description: "Stylish and affordable earbuds with a sporty design and secure fit.",
    features: [
    "IWP (Insta Wake N' Pair) Technology",
    "Up to 5 hours playback per charge",
    "IPX7 water and sweat resistance",
    "Type-C charging",
    "Dual microphones"
]
  },
  {
    id: 32,
    name: "Noise Buds VS104",
    category: "earphone",
    image: "https://m.media-amazon.com/images/I/313gcX8COtL._SX300_SY300_QL70_ML2_.jpg",
    new_price: 2500,
    old_price: 4000,
    short_description: "Entry-level earbuds with a comfortable design and long battery life for everyday use.",
    features: [
    "Up to 30 hours of playback",
    "Instacharge™ technology",
    "IPX5 water resistance",
    "Hyper Sync™ Technology",
    "13mm drivers"    
]
  },
  {
    id: 33,
    name: "Beats Fit Pro",
    category: "earphone",
    image: "https://tse4.mm.bing.net/th/id/OIP.fjm6Oq9iC3Nfq1-dPau1GgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 18000,
    old_price: 20000,
    short_description: "Secure-fit earbuds for an active lifestyle, featuring Active Noise Cancellation and Spatial Audio.",
    features: [
    "Secure-fit wingtips",
    "Active Noise Cancellation",
    "Transparency Mode",
    "Spatial Audio with dynamic head tracking",
    "Apple H1 chip"
]
  },
  {
    id: 34,
    name: "Sennheiser Momentum TW3",
    category: "earphone",
    image: "https://img-api.mac4ever.com/1200/0/dd033641ba_capture-d-ecran-2022-11-02-a-18-21-18.png",
    new_price: 21000,
    old_price: 23000,
    short_description: "Audiophile-grade earbuds with superior sound quality and adaptive noise cancellation.",
    features: [
    "Sennheiser TrueResponse transducer",
    "Adaptive Noise Cancellation",
    "High-resolution audio with aptX Adaptive",
    "IPX4 splash resistance",
    "Personalized sound with a built-in equalizer"    
]
  },
  {
    id: 35,
    name: "Oppo Enco Air3 Pro",
    category: "earphone",
    image: "https://newsimg.giznext.com/mobile/production/news/wp-content/uploads/2023/07/11145754/1-15.png",
    new_price: 6500,
    old_price: 8000,
    short_description: "Feature-rich earbuds with bamboo fiber diaphragms and Active Noise Cancellation.",
    features: [
    "Bamboo Fiber Diaphragm",
    "Coaxial Dual-driver System",
    "49dB Active Noise Cancellation",
    "Bluetooth 5.3",
    "IP55 dust and water resistance"
]
  },
  {
    id: 36,
    name: "Redmi Buds 4 Pro",
    category: "earphone",
    image: "https://tse4.mm.bing.net/th/id/OIP.KQiSKhP8BCPIwxx-6u-GxQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 5500,
    old_price: 7000,
    short_description: "Affordable wireless earbuds with immersive sound and a long battery life.",
    features: [
    "Hi-Res Audio Wireless support",
    "43dB Active Noise Cancellation",
    "36 hours of battery life with case",
    "IP54 dust and water resistance",
    "Dual device smart connectivity"
]
  },

  // ---------------- Appliances ----------------
  {
    id: 37,
    name: "LG 7kg Washing Machine",
    category: "appliances",
    image: "https://www.lg.com/in/images/washing-machines/md05987837/gallery/large08.jpg",
    new_price: 32000,
    old_price: 35000,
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
    id: 38,
    name: "Samsung 253L Refrigerator",
    category: "appliances",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/rt28a3022gs-hl/gallery/in-253l-double-door-refrigerator-digital-inverter-technology-rt28a3022gs-rt28a3022gs-hl-534563097?$650_519_PNG$",
    new_price: 28000,
    old_price: 31000,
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
    id: 39,
    name: "Whirlpool 1.5 Ton AC",
    category: "appliances",
    image: "https://m.media-amazon.com/images/I/41lS8k3TD6L._SL1200_.jpg",
    new_price: 42000,
    old_price: 46000,
    short_description: "A powerful and intelligent air conditioner for fast cooling and energy saving.",
    features: [
    "1.5 Ton capacity",
    "IntelliSense Inverter Technology",
    "6th Sense FastCool Technology",
    "Copper Condenser Coil",
    "Stabilizer Free Operation"
]
  },
  {
    id: 40,
    name: "Philips Air Fryer",
    category: "appliances",
    image: "https://cdn.shopify.com/s/files/1/2505/5340/products/15794238175e24184965088_1024x1024@2x.jpg?v=1585653082",
    new_price: 15000,
    old_price: 17000,
    short_description: "A healthy way to fry, bake, roast, and grill your favorite foods with little to no oil.",
    features: [
    "Rapid Air Technology",
    "Adjustable temperature control",
    "Dishwasher-safe parts",
    "Digital display",
    "Keep Warm function"
]
  },    
  {
    id: 41,
    name: "Dyson V11 Vacuum Cleaner",
    category: "appliances",
    image: "https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/leap-petite-global/dynamic-media/vacuums/sticks/248-l-j/primary/primary-gold-sb.png?fmt=png-alpha&scl=1&fmt=png-alpha",
    new_price: 45000,
    old_price: 50000,
    short_description: "A powerful and intelligent cordless vacuum cleaner that deep cleans all types of floors.",
    features: [
    "Dyson Hyperdymium™ motor",
    "LCD screen for real-time reporting",
    "Up to 60 minutes of fade-free power",
    "Dynamic Load Sensor (DLS) technology",
    "Whole-machine filtration"
]
  },
  {
    id: 42,
    name: "Prestige Gas Stove",
    category: "appliances",
    image: "https://m.media-amazon.com/images/I/618eYg68w+L._SL1500_.jpg",
    new_price: 6500,
    old_price: 8000,
    short_description: "A durable and efficient gas stove with a sleek glass top design.",
    features: [
    "Shatter-proof toughened glass top",
    "High-efficiency brass burners",
    "Ergonomic knob design",
    "Spill-proof design",
    "Manual ignition"
]
  },
  {
    id: 43,
    name: "Bajaj 25L Microwave",
    category: "appliances",
    image: "https://cdn.shopclues.com/images/detailed/3/bajaj-platini-oven__32849_std.jpg",
    new_price: 12000,
    old_price: 14000,
    short_description: "A versatile microwave oven for all your cooking needs, from heating to baking and grilling.",
    features: [
    "25L capacity",
    "Convection + Grill + Solo functions",
    "Digital display",
    "Child safety lock",
    "Multiple auto-cook menus"
]
  },
  {    
    id: 44,
    name: "IFB Dishwasher",
    category: "appliances",
    image: "https://tse2.mm.bing.net/th/id/OIP.NoGvzTW5vsyotHaaY7uuqQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 38000,
    old_price: 42000,
    short_description: "An efficient and silent dishwasher for a hassle-free cleaning experience.",
    features: [
    "12 place setting capacity",
    "8 wash programs",
    "Eco-friendly washing",
    "Steam cleaning function",
    "Water softener"
]
  },
  {
    id: 45,
    name: "Voltas 1.5 Ton Split AC",
    category: "appliances",
    image: "https://m.media-amazon.com/images/I/617aVmPTeIL._AC_.jpg",
    new_price: 40000,
    old_price: 45000,
    short_description: "A high-performance split AC with an inverter compressor for energy savings and silent operation.",
   features: [
   "1.5 Ton capacity",
   "Inverter compressor",
   "Copper Condenser Coil",
   "High Ambient Cooling",
   "Active Dehumidifier"
]
  },
  {   
    id: 46,
    name: "Crompton Ceiling Fan",
    category: "appliances",
    image: "https://rukminim1.flixcart.com/image/1408/1408/fan/y/j/d/crompton-greaves-aura-original-imaefs9vzkqn5qhm.jpeg?q=90",
    new_price: 3200,
    old_price: 4000,
    short_description: "A stylish and powerful ceiling fan for effective air circulation.",
    features: [
    "High-speed motor",
    "Double ball bearings",
    "Elegant design",
    "Powder-coated blades",
    "Anti-dust technology"
]
  },
  {
    id: 47,
    name: "Bosch Mixer Grinder",
    category: "appliances",
    image: "https://tse1.mm.bing.net/th/id/OIP.IzrJgHNWJ4ydIfFFH108awHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 8000,
    old_price: 9500,
    short_description: "A robust and durable mixer grinder for all your kitchen grinding needs.",
    features: [
    "1000W motor",
    "Unique Stone Pounding Technology",
    "Hands-free operation with suction feet",
    "Overload protector",
    "Multiple stainless steel jars"
]
  },
  {
    id: 48,
    name: "Kent Water Purifier",
    category: "appliances",
    image: "https://tse1.mm.bing.net/th/id/OIP.5nhF1KEYc3D9ZRusK_KO5AAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 18000,
    old_price: 20000,
    short_description: "An advanced water purifier for clean and safe drinking water.",
    features: [
    "RO+UV+UF+TDS Control",
    "8L storage tank",
    "Wall-mounted design",
    "Fully automatic operation",
    "NSF & WQA certified"    
]
  },
  {
    id: 49,
    name: "Philips Steam Iron",
    category: "appliances",
    image: "https://images.philips.com/is/image/philipsconsumer/a16692ddfb074234a9e6ae0500a0a51f?$jpglarge$&wid=1250",
    new_price: 3500,
    old_price: 4500,
    short_description: "A reliable and efficient steam iron for effortless wrinkle removal.",
    features: [
    "Continuous steam output",
    "Non-stick soleplate",    
    "Drip-stop system",
    "Vertical steam function",
    "Easy-to-use temperature control"
]
  },
  {
    id: 50,
    name: "Samsung 55-inch 4K TV",
    category: "appliances",
    image: "https://images.samsung.com/is/image/samsung/p6pim/uk/qe55q75catxxu/gallery/uk-qled-q70c-qe55q75catxxu-536638584?$650_519_PNG$",
    new_price: 75000,
    old_price: 82000,
    short_description: "A stunning 4K Smart TV with a slim design and vibrant picture quality.",
    features: [
    "55-inch QLED display",
    "4K resolution",
    "Tizen Smart TV OS",
    "Quantum Processor Lite",
    "Object Tracking Sound Lite (OTS Lite)"
]
  },

  {id: 101,
    name: "iPhone 15 Pro",
    category: "phone",
    image: "https://b2c-contenthub.com/wp-content/uploads/2023/09/5-15.png",
   new_price: 1199,
    oldPrice: 1399,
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
    id: 102,
    name: "Samsung Galaxy S24 Ultra",
      category: "phone",
    image: "https://images.samsung.com/is/image/samsung/p6pim/sg/2401/gallery/sg-galaxy-s24-s928-490282-sm-s928blbcxsp-539391245?$650_519_PNG$",
   new_price: 1099,
   old_price: 1299,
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
    id: 103,
    name: "MacBook Air M3",
       category: "laptop",
    image: "https://www.apple.com/newsroom/images/2024/03/apple-unveils-the-new-13-and-15-inch-macbook-air-with-the-powerful-m3-chip/article/Apple-MacBook-Air-2-up-hero-240304_big.jpg.large_2x.jpg",
  new_price: 1299,
   old_price: 1499,
     short_description: "A super-thin and lightweight laptop powered by the Apple M3 chip, offering incredible performance and efficiency.",
    features: [
      "Apple M3 chip",
      "Liquid Retina display",
      "Fanless design",
      "MagSafe 3 charging port",
      "Up to 18 hours of battery life"
    ]
  },
  {
    id: 104,
    name: "Sony WH-1000XM5 Headphones",
      category: "earphone",
    image: "https://www.sony.com/is/image/gwtprod/f4b4580f439b31bd31ad70c393983cd1?fmt=png-alpha&wid=515&hei=515&trf=trim",
  new_price: 349,
  old_price: 449,
  short_description: "Industry-leading noise-canceling headphones with exceptional audio quality and a comfortable design.",
    features: [
      "Integrated Processor V1",
      "Multiple Noise Sensor technology",
      "LDAC codec support",
      "Speak-to-Chat function",
      "Up to 30 hours of battery life"
    ]
  },
  {
    id: 105,
    name: "Apple Watch Series 9",
      category: "appliances",
    image: "https://tse3.mm.bing.net/th/id/OIP.xNx2-aJLplkBRWxY4WJ7NAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
   new_price: 399,
   old_price: 499,
    short_description: "A premium smartwatch with a brilliant display and advanced health and fitness tracking features.",
    features: [
      "S9 SiP chip",
      "Double Tap gesture",
      "On-device Siri",
      "Precision Finding for iPhone",
      "Blood oxygen and ECG apps"
    ]
  },
  {
    id:106,
    name: "Dell XPS 13 Laptop",
      category: "laptop",
    image: "https://tse2.mm.bing.net/th/id/OIP.e0okYxdoNvD6_ja6zkvQTgHaFl?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: 999,
   old_price: 1199,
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
    id: 107,
    name: "Noise Cancelling Earbuds",
        category: "earphone",
    image: "https://www.bassheadspeakers.com/wp-content/uploads/2020/01/Echo-Buds-Noise-Cancelling-Earbuds.jpg",
    new_price: "₹2,999",
    old_price: "₹4,499",
    short_description: "Affordable noise-canceling earbuds with a comfortable design and powerful sound.",
    features: [
      "Active Noise Cancelling",
      "Long battery life",
      "IPX4 water and sweat resistance",
      "Dual microphones for clear calls"
    ]
  },
  {
    id: 108,
    name: "Smart Home Camera",
       category: "appliances",
    image: "https://tse2.mm.bing.net/th/id/OIP.dyfhv76CDCG1yQ0usksxJgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    new_price: "₹3,799",
    old_price: "₹5,499",
    short_description: "A smart home security camera with high-definition video and motion detection.",
    features: [
      "1080p HD resolution",
      "Motion detection alerts",
      "Two-way audio",
      "Night vision",
      "Cloud and local storage options"
    ]
  },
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

export default all_product;
