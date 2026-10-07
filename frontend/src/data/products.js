const baseProducts = [
  // --- Mobile Phones ---
  {
    name: "iPhone 15 Pro", brand: "Apple", category: "Mobile Phones",
    basePrice: 999.00, baseRating: 4.8,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    description: "Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and a more versatile Pro camera system. Perfect for power users and mobile photographers.",
    features: ["A17 Pro chip", "Titanium design", "48MP Main camera", "USB-C", "Action Button"],
    specs: { storage: "256GB", screen: "6.1-inch Super Retina XDR", OS: "iOS 17" }
  },
  {
    name: "Galaxy S24 Ultra", brand: "Samsung", category: "Mobile Phones",
    basePrice: 1299.99, baseRating: 4.7,
    image: "https://images.unsplash.com/photo-1610945265064-3234dac152d4?w=600&auto=format&fit=crop&q=80",
    description: "Epic, just like that. Powered by Galaxy AI, featuring a built-in S Pen, a massive 200MP camera, and a stunning 6.8-inch flat display shielded by Corning Gorilla Armor.",
    features: ["Galaxy AI", "Built-in S Pen", "200MP Camera", "Snapdragon 8 Gen 3"],
    specs: { storage: "512GB", screen: "6.8-inch Dynamic AMOLED", OS: "Android 14" }
  },
  {
    name: "Pixel 8 Pro", brand: "Google", category: "Mobile Phones",
    basePrice: 899.00, baseRating: 4.6,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    description: "The most powerful Pixel yet. Features the Google Tensor G3 chip, advanced AI photo editing tools like Magic Editor, and a polished design with a matte glass back.",
    features: ["Google Tensor G3", "Magic Eraser", "Temperature sensor", "7 years of updates"],
    specs: { storage: "128GB", screen: "6.7-inch Super Actua", OS: "Android 14" }
  },
  {
    name: "OnePlus 12", brand: "OnePlus", category: "Mobile Phones",
    basePrice: 799.99, baseRating: 4.5,
    image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=600&auto=format&fit=crop&q=80",
    description: "Smooth beyond belief. Features the Snapdragon 8 Gen 3, a massively bright 2K 120Hz display, and an industry-leading 4th Gen Hasselblad Camera for Mobile.",
    features: ["Snapdragon 8 Gen 3", "Hasselblad Camera", "100W SuperVOOC charging"],
    specs: { storage: "256GB", screen: "6.82-inch AMOLED", OS: "OxygenOS 14" }
  },
  {
    name: "Galaxy Z Fold 5", brand: "Samsung", category: "Mobile Phones",
    basePrice: 1799.99, baseRating: 4.4,
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&auto=format&fit=crop&q=80",
    description: "The ultimate multitasking powerhouse. A massive 7.6-inch main display unfolds to give you a tablet-like experience in your pocket, with a redesigned zero-gap hinge.",
    features: ["7.6-inch folding screen", "Zero-gap hinge", "Multitasking up to 3 apps"],
    specs: { storage: "512GB", screen: "7.6-inch Foldable Dynamic AMOLED", OS: "Android 13" }
  },
  
  // --- TVs ---
  {
    name: "C3 Series OLED 4K", brand: "LG", category: "TVs",
    basePrice: 1499.00, baseRating: 4.8,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&auto=format&fit=crop&q=80",
    description: "Experience the brilliance of LG OLED evo. Powered by the a9 AI Processor Gen6, offering perfect black, infinite contrast, and deeply immersive sound for home cinema.",
    features: ["OLED evo", "120Hz Refresh Rate", "Dolby Vision & Atmos", "G-Sync & FreeSync"],
    specs: { size: "65-inch", resolution: "4K UHD", smartPlatform: "webOS" }
  },
  {
    name: "S90C OLED 4K", brand: "Samsung", category: "TVs",
    basePrice: 1599.99, baseRating: 4.7,
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&auto=format&fit=crop&q=80",
    description: "Samsung's Quantum HDR OLED delivers deep blacks and impossibly bright colors. Featuring a LaserSlim design and Neural Quantum Processor with 4K upscaling.",
    features: ["Quantum Dot OLED", "Neural Quantum Processor", "LaserSlim Design", "144Hz Gaming"],
    specs: { size: "65-inch", resolution: "4K UHD", smartPlatform: "Tizen" }
  },
  {
    name: "BRAVIA XR A95L", brand: "Sony", category: "TVs",
    basePrice: 2799.99, baseRating: 4.9,
    image: "https://images.unsplash.com/photo-1601944177325-f8867652837f?w=600&auto=format&fit=crop&q=80",
    description: "Sony's flagship QD-OLED TV. The Cognitive Processor XR understands how humans see and hear, delivering our widest palette of colors and deepest blacks.",
    features: ["QD-OLED", "Cognitive Processor XR", "Acoustic Surface Audio+", "Google TV"],
    specs: { size: "65-inch", resolution: "4K UHD", smartPlatform: "Google TV" }
  },
  {
    name: "QM8 QLED Mini-LED", brand: "TCL", category: "TVs",
    basePrice: 1199.99, baseRating: 4.5,
    image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&auto=format&fit=crop&q=80",
    description: "TCL's QM8 series offers breathtaking 4K HDR imagery with Mini-LED ULTRA technology, delivering up to 2,000+ local dimming zones for unparalleled contrast.",
    features: ["Mini-LED ULTRA", "2000 nits peak brightness", "IMAX Enhanced", "Game Accelerator 240"],
    specs: { size: "65-inch", resolution: "4K UHD", smartPlatform: "Google TV" }
  },
  {
    name: "U8K Mini-LED 4K", brand: "Hisense", category: "TVs",
    basePrice: 899.99, baseRating: 4.4,
    image: "https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=600&auto=format&fit=crop&q=80",
    description: "Incredible value for high-end features. The U8K packs Mini-LED Pro, Quantum Dot Color, and 144Hz native refresh rate into an accessible premium TV.",
    features: ["Mini-LED Pro", "Quantum Dot Color", "1500 nits brightness", "144Hz VRR"],
    specs: { size: "55-inch", resolution: "4K UHD", smartPlatform: "Google TV" }
  },
  
  // --- Clothes ---
  {
    name: "501 Original Fit Jeans", brand: "Levi's", category: "Clothes",
    basePrice: 79.50, baseRating: 4.6,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=80",
    description: "The blueprint for every pair of jeans in existence. Features the iconic straight fit and signature button fly that has been loved for generations.",
    features: ["100% Cotton", "Button fly", "Regular fit through thigh", "Straight leg"],
    specs: { material: "Denim", fit: "Straight", gender: "Men" }
  },
  {
    name: "Sportswear Club Fleece", brand: "Nike", category: "Clothes",
    basePrice: 55.00, baseRating: 4.7,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=80",
    description: "A closet staple, the Nike Sportswear Club Fleece Pullover Hoodie combines classic style with the soft comfort of fleece for an elevated, everyday look.",
    features: ["Fleece fabric", "Drawstring hood", "Kangaroo pocket", "Ribbed hem"],
    specs: { material: "80% Cotton/20% Polyester", fit: "Standard", gender: "Unisex" }
  },
  {
    name: "Better Sweater 1/4-Zip", brand: "Patagonia", category: "Clothes",
    basePrice: 119.00, baseRating: 4.8,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop&q=80",
    description: "A warm, low-bulk quarter-zip pullover made of soft, sweater-knit recycled polyester fleece. Fair Trade Certified sewn.",
    features: ["100% recycled polyester", "Sweater-knit face", "Quarter-zip with stand-up collar"],
    specs: { material: "Fleece", fit: "Regular", gender: "Men" }
  },
  {
    name: "McMurdo Parka", brand: "The North Face", category: "Clothes",
    basePrice: 350.00, baseRating: 4.7,
    image: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=600&auto=format&fit=crop&q=80",
    description: "Tackle the harshest winter weather in this rugged, waterproof parka insulated with 600-fill recycled waterfowl down and featuring a faux-fur ruff.",
    features: ["Waterproof DryVent shell", "600-fill down", "Removable faux-fur ruff", "Multiple pockets"],
    specs: { material: "Nylon/Down", fit: "Relaxed", gender: "Men" }
  },
  {
    name: "Tiro 21 Track Pants", brand: "Adidas", category: "Clothes",
    basePrice: 50.00, baseRating: 4.6,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
    description: "Rooted in soccer heritage but built for the streets. These track pants feature moisture-absorbing AEROREADY to keep you dry and comfortable.",
    features: ["AEROREADY tech", "Tapered fit", "Ankle zips", "Zippered pockets"],
    specs: { material: "100% Recycled Polyester", fit: "Tapered", gender: "Unisex" }
  },
  
  // --- Hats ---
  {
    name: "59FIFTY Authentic Cap", brand: "New Era", category: "Hats",
    basePrice: 39.99, baseRating: 4.8,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop&q=80",
    description: "The official on-field cap of Major League Baseball. Features a fitted, structured design with a high crown and a flat visor.",
    features: ["Fitted sizing", "High crown", "Flat visor", "Embroidered logo"],
    specs: { material: "100% Polyester", style: "Fitted", size: "Various" }
  },
  {
    name: "Knit Cuffed Beanie", brand: "Carhartt", category: "Hats",
    basePrice: 19.99, baseRating: 4.7,
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&auto=format&fit=crop&q=80",
    description: "A winter essential. The Carhartt A18 acrylic watch hat is made of warm, stretchable rib-knit fabric for a comfortable fit.",
    features: ["100% acrylic rib-knit", "Stretchable", "Carhartt label sewn on front"],
    specs: { material: "Acrylic", style: "Beanie", size: "One Size" }
  },
  {
    name: "Dri-FIT Legacy 91", brand: "Nike", category: "Hats",
    basePrice: 28.00, baseRating: 4.6,
    image: "https://images.unsplash.com/photo-1556306535-0f09a536f01f?w=600&auto=format&fit=crop&q=80",
    description: "Stay focused on your game with the Nike Dri-FIT Legacy 91 Hat, featuring sweat-wicking fabric and an adjustable closure.",
    features: ["Dri-FIT technology", "Adjustable strap", "Embroidered eyelets"],
    specs: { material: "Polyester", style: "Adjustable", size: "One Size" }
  },
  {
    name: "Bora Bora Booney II", brand: "Columbia", category: "Hats",
    basePrice: 30.00, baseRating: 4.5,
    image: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=600&auto=format&fit=crop&q=80",
    description: "Ideal for fishing or hiking, this sun hat features Omni-Shade UPF 50 sun protection and an Omni-Wick sweatband to keep you cool.",
    features: ["UPF 50 sun protection", "Moisture-wicking sweatband", "Adjustable chin strap", "Mesh vent ring"],
    specs: { material: "Nylon", style: "Sun Hat", size: "One Size" }
  },
  {
    name: "P-6 Logo Trucker Hat", brand: "Patagonia", category: "Hats",
    basePrice: 35.00, baseRating: 4.8,
    image: "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=600&auto=format&fit=crop&q=80",
    description: "A classic mid-crown trucker hat featuring an organic cotton front, a polyester mesh back, and an adjustable snap closure.",
    features: ["Organic cotton canvas", "Mesh back for ventilation", "Snap closure", "Fair Trade Certified"],
    specs: { material: "Cotton/Mesh", style: "Trucker", size: "Adjustable" }
  },
  
  // --- Accessories ---
  {
    name: "WH-1000XM5 Wireless Headphones", brand: "Sony", category: "Accessories",
    basePrice: 399.99, baseRating: 4.8,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&auto=format&fit=crop&q=80",
    description: "Industry-leading noise canceling with two processors and eight microphones. Up to 30-hour battery life with quick charging. Ultra-comfortable lightweight design.",
    features: ["Industry-leading ANC", "30-hour battery", "Multipoint connection", "Auto Pause/Play"],
    specs: { connectivity: "Bluetooth 5.2", weight: "250g", type: "Over-ear" }
  },
  {
    name: "AirPods Pro (2nd Gen)", brand: "Apple", category: "Accessories",
    basePrice: 249.00, baseRating: 4.9,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&auto=format&fit=crop&q=80",
    description: "Re-engineered for richer audio, featuring up to 2x more active noise cancellation, Adaptive Transparency, and personalized Spatial Audio.",
    features: ["Active Noise Cancellation", "Adaptive Transparency", "H2 chip", "MagSafe charging case"],
    specs: { connectivity: "Bluetooth 5.3", type: "In-ear", battery: "Up to 6 hours (buds)" }
  },
  {
    name: "Fenix 7 Solar", brand: "Garmin", category: "Accessories",
    basePrice: 799.99, baseRating: 4.7,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80",
    description: "Rugged multisport GPS watch with solar charging. Features a scratch-resistant Power Glass lens that uses the sun's energy to extend battery life.",
    features: ["Solar charging", "Built-in sports apps", "PacePro technology", "Pulse Ox sensor"],
    specs: { display: "1.3-inch", waterRating: "10 ATM", battery: "Up to 22 days (solar)" }
  },
  {
    name: "QuietComfort Ultra", brand: "Bose", category: "Accessories",
    basePrice: 429.00, baseRating: 4.6,
    image: "https://images.unsplash.com/photo-1546435770-a3e426fac8dc?w=600&auto=format&fit=crop&q=80",
    description: "World-class noise cancellation meets breakthrough spatial audio for more immersive listening. Premium design and luxurious comfort.",
    features: ["Bose Immersive Audio", "CustomTune technology", "24-hour battery", "Aware Mode"],
    specs: { connectivity: "Bluetooth 5.3", weight: "252g", type: "Over-ear" }
  },
  {
    name: "PowerCore 10000", brand: "Anker", category: "Accessories",
    basePrice: 25.99, baseRating: 4.8,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&auto=format&fit=crop&q=80",
    description: "One of the smallest and lightest 10,000mAh portable chargers. Provides almost three-and-a-half iPhone 8 charges or two-and-a-half Galaxy S8 charges.",
    features: ["10,000mAh capacity", "PowerIQ technology", "Ultra-compact", "MultiProtect safety"],
    specs: { ports: "1 USB-A, 1 Micro-USB", weight: "180g", capacity: "10000mAh" }
  }
];

export const products = [];
let idCounter = 1;

// To generate exactly 100 products (25 base * 4 variants)
baseProducts.forEach(base => {
    const variants = ["Standard Edition", "Pro Edition", "Premium Bundle", "Refurbished"];
    
    variants.forEach((variantName, index) => {
        // Tweak price and ratings based on variant
        let priceMod = 0;
        let ratingMod = 0;
        let stockMod = 0.95; // 95% chance in stock

        if (variantName === "Pro Edition") {
            priceMod = base.basePrice * 0.2; // 20% more expensive
        } else if (variantName === "Premium Bundle") {
            priceMod = base.basePrice * 0.4; 
        } else if (variantName === "Refurbished") {
            priceMod = -(base.basePrice * 0.3); // 30% cheaper
            ratingMod = -0.3;
            stockMod = 0.6; // less likely in stock
        }

        const calculatedPrice = parseFloat((base.basePrice + priceMod).toFixed(2));
        const calculatedRating = parseFloat(Math.max(1, Math.min(5, base.baseRating + ratingMod)).toFixed(1));

        products.push({
            id: `prod-${idCounter.toString().padStart(3, '0')}`,
            name: `${base.name} - ${variantName}`,
            brand: base.brand,
            category: base.category,
            price: calculatedPrice,
            rating: calculatedRating,
            reviewCount: Math.floor(Math.random() * 5000) + 50,
            image: base.image,
            inStock: Math.random() < stockMod,
            description: base.description,
            features: base.features,
            specs: {
                ...base.specs,
                variant: variantName
            }
        });
        idCounter++;
    });
});
