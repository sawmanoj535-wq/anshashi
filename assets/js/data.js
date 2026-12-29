// ============================================================
// INDIAN FOOD MY HOME â€” Food Database FINAL v10
// à¤¸à¤­à¥€ images local folder à¤•à¥€ real photos use à¤•à¤° à¤°à¤¹à¥€ à¤¹à¥ˆà¤‚
// à¤¹à¤° dish à¤•à¤¾ à¤¨à¤¾à¤® = à¤‰à¤¸à¤•à¥€ exact matching photo file
// ============================================================

const FOOD_DATABASE = {
  veg: {

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // PARATHA
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    paratha: [
      {
        id: "v001",
        name: "Aloo Paratha",
        category: "Veg", subcategory: "Paratha",
        price: 60,
        description: "Crispy whole wheat flatbread stuffed with spiced mashed potatoes, served with butter, curd & pickle.",
        image: "aloo paratha.jpg",
        rating: 4.8, reviews: 245, bestseller: true, tag: "Bestseller"
      },
      {
        id: "v002",
        name: "Paneer Paratha",
        category: "Veg", subcategory: "Paratha",
        price: 80,
        description: "Golden flaky paratha stuffed with crumbled cottage cheese & aromatic spices. Served with mint chutney.",
        image: "paneer paratha.jpg",
        rating: 4.9, reviews: 189, bestseller: true, tag: "Chef's Pick"
      },
      {
        id: "v003",
        name: "Lachha Paratha",
        category: "Veg", subcategory: "Paratha",
        price: 50,
        description: "Multi-layered, crispy whole wheat paratha with beautiful flaky layers, made with pure ghee.",
        image: "lachha paratha.jpg",
        rating: 4.7, reviews: 156, bestseller: false, tag: "Popular"
      }
    ],

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // VEG MOMOS
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    vegMomos: [
      {
        id: "v004",
        name: "Chilli Veg Momos",
        category: "Veg", subcategory: "Momos",
        price: 80,
        description: "Steamed veg dumplings tossed in fiery chilli sauce with bell peppers & onions. Hot & spicy!",
        image: "chilli veg momos.jpg",
        rating: 4.8, reviews: 312, bestseller: true, tag: "Spicy ðŸŒ¶"
      },
      {
        id: "v005",
        name: "Fried Veg Momos",
        category: "Veg", subcategory: "Momos",
        price: 90,
        description: "Crispy golden deep-fried vegetable momos with a crunchy exterior & juicy filling. Served with dip.",
        image: "fried veg momos.jpg",
        rating: 4.7, reviews: 278, bestseller: true, tag: "Crispy"
      },
      {
        id: "v006",
        name: "Kurkure Veg Momos",
        category: "Veg", subcategory: "Momos",
        price: 100,
        description: "Super crunchy momos coated with a special crispy batter, filled with spiced veggies. Fan favourite!",
        image: "kurkure veg momos.jpg",
        rating: 4.9, reviews: 401, bestseller: true, tag: "Must Try"
      }
    ],

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // INDIAN FOOD
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    indianFood: [
      {
        id: "v007",
        name: "Dal Chawal",
        category: "Veg", subcategory: "Indian Food",
        price: 70,
        description: "Comforting yellow lentil dal served with perfectly cooked steamed basmati rice. A home-style classic.",
        image: "dal chawal.jpg",
        rating: 4.6, reviews: 198, bestseller: false, tag: "Comfort Food"
      },
      {
        id: "v008",
        name: "Chokha",
        category: "Veg", subcategory: "Indian Food",
        price: 40,
        description: "Traditional Bihari roasted & mashed vegetables with mustard oil, garlic & chillies. Authentic flavour.",
        image: "chokha.jpg",
        rating: 4.5, reviews: 134, bestseller: false, tag: "Traditional"
      },
      {
        id: "v009",
        name: "Chutneys",
        category: "Veg", subcategory: "Indian Food",
        price: 20,
        description: "Assorted fresh chutneys: mint-coriander, tamarind-date & roasted garlic. Perfect accompaniment.",
        image: "chutneys.jpg",
        rating: 4.7, reviews: 89, bestseller: false, tag: "Sides"
      },
      {
        id: "v010",
        name: "Dal Makhani",
        category: "Veg", subcategory: "Indian Food",
        price: 130,
        description: "Rich creamy black lentil dal slow-cooked overnight with butter, cream & aromatic spices. Restaurant classic.",
        image: "dal makhani.jpg",
        rating: 4.9, reviews: 567, bestseller: true, tag: "Classic"
      },
      {
        id: "v011",
        name: "Makhani Dal",
        category: "Veg", subcategory: "Indian Food",
        price: 110,
        description: "Velvety smooth buttery dal made with yellow lentils, tomato-cream base & a touch of fenugreek.",
        image: "makhani dal.jpg",
        rating: 4.7, reviews: 223, bestseller: false, tag: "Creamy"
      }
    ],

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // VEGETABLES
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    vegetables: [
      {
        id: "v012",
        name: "Paneer Masala",
        category: "Veg", subcategory: "Vegetables",
        price: 150,
        description: "Soft cottage cheese cubes in rich spiced tomato-onion gravy with whole spices & kasoori methi.",
        image: "paneer masala.jpg",
        rating: 4.8, reviews: 445, bestseller: true, tag: "Bestseller"
      },
      {
        id: "v013",
        name: "Butter Paneer",
        category: "Veg", subcategory: "Vegetables",
        price: 160,
        description: "Paneer in velvety smooth butter-tomato-cream sauce, mildly spiced with cardamom & bay leaves.",
        image: "butter paneer.jpg",
        rating: 4.9, reviews: 678, bestseller: true, tag: "Most Loved"
      },
      {
        id: "v014",
        name: "Aloo Sabzi",
        category: "Veg", subcategory: "Vegetables",
        price: 80,
        description: "Dry spiced potato curry with mustard seeds, turmeric & fresh coriander. Simple yet delicious.",
        image: "aloo sabzi.jpg",
        rating: 4.5, reviews: 167, bestseller: false, tag: "Simple"
      },
      {
        id: "v015",
        name: "Bandha Sabzi",
        category: "Veg", subcategory: "Vegetables",
        price: 90,
        description: "Stir-fried cabbage with green chillies, mustard seeds, curry leaves & fresh coconut. Light & healthy.",
        image: "bandha sabzi.jpg",
        rating: 4.4, reviews: 112, bestseller: false, tag: "Healthy"
      },
      {
        id: "v016",
        name: "Badi Sabzi",
        category: "Veg", subcategory: "Vegetables",
        price: 100,
        description: "Traditional sun-dried lentil dumplings cooked in tangy tomato-onion gravy with authentic spice blend.",
        image: "badi sabzi.jpg",
        rating: 4.6, reviews: 134, bestseller: false, tag: "Traditional"
      },
      {
        id: "v017",
        name: "Mushroom Masala",
        category: "Veg", subcategory: "Vegetables",
        price: 140,
        description: "Tender mushrooms in rich onion-tomato masala with kashmiri chilli & garam masala. Earthy & aromatic.",
        image: "mushroom masala.jpg",
        rating: 4.7, reviews: 289, bestseller: true, tag: "Trending"
      }
    ],

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // RICE
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    rice: [
      {
        id: "v018",
        name: "Veg Pulao",
        category: "Veg", subcategory: "Rice",
        price: 120,
        description: "Fragrant basmati rice cooked with seasonal vegetables, whole spices & saffron. Light one-pot meal.",
        image: "veg pulao.jpg",
        rating: 4.7, reviews: 234, bestseller: false, tag: "Aromatic"
      },
      {
        id: "v019",
        name: "Veg Fried Rice",
        category: "Veg", subcategory: "Rice",
        price: 110,
        description: "Wok-tossed basmati rice with colourful vegetables, soy sauce & spring onions. Indo-Chinese style.",
        image: "veg fride rice.jpg",
        rating: 4.6, reviews: 312, bestseller: true, tag: "Popular"
      },
      {
        id: "v020",
        name: "Plain Rice",
        category: "Veg", subcategory: "Rice",
        price: 50,
        description: "Perfectly steamed long-grain basmati rice, fluffy & separate. Ideal with any curry or dal.",
        image: "plain rice.jpg",
        rating: 4.5, reviews: 178, bestseller: false, tag: "Basic"
      },
      {
        id: "v021",
        name: "Jeera Rice",
        category: "Veg", subcategory: "Rice",
        price: 80,
        description: "Aromatic cumin-tempered basmati rice with whole spices, ghee & fresh coriander garnish.",
        image: "jeera rice.jpg",
        rating: 4.8, reviews: 267, bestseller: true, tag: "Favourite"
      }
    ]
  },

  nonVeg: {

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // CHICKEN
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    chicken: [
      {
        id: "nv001",
        name: "Chicken Momos",
        category: "Non-Veg", subcategory: "Momos",
        price: 110,
        description: "Juicy steamed dumplings filled with minced chicken, ginger-garlic & spices. Served with spicy dip.",
        image: "chicken momos.jpg",
        rating: 4.9, reviews: 523, bestseller: true, tag: "Bestseller"
      },
      {
        id: "nv002",
        name: "Chicken Fried Momos",
        category: "Non-Veg", subcategory: "Momos",
        price: 130,
        description: "Crispy deep-fried chicken momos with a crunchy golden coating & a succulent filling inside.",
        image: "chicken fried momos.jpg",
        rating: 4.8, reviews: 389, bestseller: true, tag: "Crispy"
      },
      {
        id: "nv003",
        name: "Chicken Chilli Momos",
        category: "Non-Veg", subcategory: "Momos",
        price: 140,
        description: "Steamed chicken momos tossed in fiery Indo-Chinese chilli sauce with peppers & spring onions.",
        image: "chicken chilli momos.jpg",
        rating: 4.9, reviews: 467, bestseller: true, tag: "ðŸŒ¶ Hot"
      },
      {
        id: "nv004",
        name: "Chicken Kurkure Momos",
        category: "Non-Veg", subcategory: "Momos",
        price: 150,
        description: "Extra crunchy chicken momos with special crispy coating. Irresistibly addictive & flavourful.",
        image: "chicken kurkure momos.jpg",
        rating: 4.9, reviews: 534, bestseller: true, tag: "Most Ordered"
      },
      {
        id: "nv005",
        name: "Chicken Curry",
        category: "Non-Veg", subcategory: "Chicken",
        price: 180,
        description: "Tender chicken pieces in robust onion-tomato curry with whole spices & fresh ground masala.",
        image: "chicken curry.jpg",
        rating: 4.7, reviews: 445, bestseller: false, tag: "Classic"
      },
      {
        id: "nv006",
        name: "Butter Chicken",
        category: "Non-Veg", subcategory: "Chicken",
        price: 220,
        description: "Iconic Mughlai dish â€” tender chicken in silky butter-tomato-cream sauce. Mild, rich & indulgent.",
        image: "butter chicken.jpg",
        rating: 5.0, reviews: 892, bestseller: true, tag: "â­ No.1 Dish"
      },
      {
        id: "nv007",
        name: "Chicken Masala",
        category: "Non-Veg", subcategory: "Chicken",
        price: 200,
        description: "Spicy chicken cooked in aromatic whole-spice masala with caramelised onions & green chillies.",
        image: "chicken masala.jpg",
        rating: 4.8, reviews: 378, bestseller: true, tag: "Spicy"
      },
      {
        id: "nv008",
        name: "Chicken Fry",
        category: "Non-Veg", subcategory: "Chicken",
        price: 190,
        description: "Marinated chicken pieces deep fried till crispy golden. Seasoned with lemon, chilli & spice mix.",
        image: "chicken fry.jpg",
        rating: 4.8, reviews: 412, bestseller: true, tag: "Crispy"
      },
      {
        id: "nv009",
        name: "Chicken Biryani",
        category: "Non-Veg", subcategory: "Chicken",
        price: 250,
        description: "Aromatic dum-cooked biryani with marinated chicken, saffron-infused basmati rice & caramelised onions.",
        image: "chicken biryani.jpg",
        rating: 4.9, reviews: 934, bestseller: true, tag: "ðŸ† No.1 Biryani"
      },
      {
        id: "nv010",
        name: "Chicken Fried Rice",
        category: "Non-Veg", subcategory: "Chicken",
        price: 160,
        description: "Indo-Chinese wok-tossed fried rice with minced chicken, egg, vegetables & soy-chilli sauce.",
        image: "chicken fried rice.jpg",
        rating: 4.7, reviews: 356, bestseller: true, tag: "Popular"
      }
    ],

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // MUTTON
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    mutton: [
      {
        id: "nv011",
        name: "Mutton Curry",
        category: "Non-Veg", subcategory: "Mutton",
        price: 280,
        description: "Slow-cooked tender mutton in spicy onion-tomato gravy with whole spices. Rich & deeply flavoured.",
        image: "mutton curry.jpg",
        rating: 4.8, reviews: 334, bestseller: true, tag: "Rich"
      },
      {
        id: "nv012",
        name: "Mutton Masala",
        category: "Non-Veg", subcategory: "Mutton",
        price: 300,
        description: "Mutton cooked in robust dry-ish masala with aromatic whole spices, ginger & garlic paste.",
        image: "mutton masala.jpg",
        rating: 4.9, reviews: 267, bestseller: true, tag: "Premium"
      },
      {
        id: "nv013",
        name: "Mutton Fry",
        category: "Non-Veg", subcategory: "Mutton",
        price: 290,
        description: "Tender mutton pieces marinated & shallow fried with curry leaves, green chillies & spice blend.",
        image: "mutton fry.jpg",
        rating: 4.7, reviews: 212, bestseller: false, tag: "Crispy"
      },
      {
        id: "nv014",
        name: "Mutton Biryani",
        category: "Non-Veg", subcategory: "Mutton",
        price: 320,
        description: "Royal dum biryani with tender mutton, aged basmati rice, saffron & caramelised onions. Khaas dish!",
        image: "mutton biryani.jpg",
        rating: 5.0, reviews: 678, bestseller: true, tag: "ðŸ† Royal"
      },
      {
        id: "nv015",
        name: "Mutton Korma",
        category: "Non-Veg", subcategory: "Mutton",
        price: 310,
        description: "Mughlai slow-cooked mutton in rich yoghurt-cream-nut gravy with fragrant whole spices & rose water.",
        image: "mutton korma.jpg",
        rating: 4.9, reviews: 289, bestseller: true, tag: "Mughlai"
      }
    ],

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // EGG
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    egg: [
      {
        id: "nv016",
        name: "Egg Curry",
        category: "Non-Veg", subcategory: "Egg",
        price: 120,
        description: "Boiled eggs in spicy onion-tomato gravy with aromatic spices, coriander & a smoky flavour.",
        image: "egg curry.jpg",
        rating: 4.6, reviews: 234, bestseller: false, tag: "Classic"
      },
      {
        id: "nv017",
        name: "Egg Bhurji",
        category: "Non-Veg", subcategory: "Egg",
        price: 100,
        description: "Indian scrambled eggs with onions, tomatoes, green chillies & spices. Desi-style breakfast favourite.",
        image: "egg bhurji.jpg",
        rating: 4.7, reviews: 312, bestseller: true, tag: "Desi Style"
      },
      {
        id: "nv018",
        name: "Egg Fried Rice",
        category: "Non-Veg", subcategory: "Egg",
        price: 130,
        description: "Wok-tossed basmati rice with scrambled eggs, vegetables, soy sauce & green onions. Quick & tasty.",
        image: "egg fried rice.jpg",
        rating: 4.7, reviews: 289, bestseller: true, tag: "Popular"
      },
      {
        id: "nv019",
        name: "Egg Omelette",
        category: "Non-Veg", subcategory: "Egg",
        price: 60,
        description: "Fluffy Indian-style masala omelette with onions, tomatoes, green chillies & fresh coriander.",
        image: "egg omelette.jpg",
        rating: 4.5, reviews: 178, bestseller: false, tag: "Simple"
      }
    ]
  }
};

// â”€â”€ Flatten all items â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ALL_FOOD_ITEMS = [
  ...FOOD_DATABASE.veg.paratha,
  ...FOOD_DATABASE.veg.vegMomos,
  ...FOOD_DATABASE.veg.indianFood,
  ...FOOD_DATABASE.veg.vegetables,
  ...FOOD_DATABASE.veg.rice,
  ...FOOD_DATABASE.nonVeg.chicken,
  ...FOOD_DATABASE.nonVeg.mutton,
  ...FOOD_DATABASE.nonVeg.egg
];

const BESTSELLERS = ALL_FOOD_ITEMS.filter(i => i.bestseller);

// â”€â”€ Today's Specials â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Formula: specialPrice = originalPrice âˆ’ (originalPrice Ã— discount% Ã· 100)
// Rounded to 2 decimal places.
// Example: â‚¹220 with 16% off â†’ 220 âˆ’ (220Ã—16/100) = 220 âˆ’ 35.20 = â‚¹184.80
function makeSpecial(id, discountPct) {
  const base = ALL_FOOD_ITEMS.find(i => i.id === id);
  if (!base) return null;
  const originalPrice = base.price;
  const saving        = parseFloat((originalPrice * discountPct / 100).toFixed(2));
  const specialPrice  = parseFloat((originalPrice - saving).toFixed(2));
  return { ...base, originalPrice, specialPrice, discount: discountPct };
}

const TODAYS_SPECIALS = [
  makeSpecial("nv006", 16),   // Butter Chicken  â‚¹220 â†’ â‚¹184.80
  makeSpecial("nv009", 20),   // Chicken Biryani â‚¹250 â†’ â‚¹200.00
  makeSpecial("v010",  24),   // Dal Makhani     â‚¹130 â†’ â‚¹98.80
  makeSpecial("v012",  21),   // Paneer Masala   â‚¹150 â†’ â‚¹118.50
].filter(Boolean);

const COMBO_MEALS = [
  {
    id: "combo001", name: "Chicken Feast Combo",
    price: 399, originalPrice: 550,
    items: ["Butter Chicken", "Chicken Biryani", "Dal Makhani", "Jeera Rice"],
    image: "butter chicken.jpg",
    description: "Complete feast for 2 â€” Butter Chicken + Biryani + Dal Makhani + Rice",
    discount: 27, serves: "2 People"
  },
  {
    id: "combo002", name: "Momo Party Pack",
    price: 299, originalPrice: 420,
    items: ["Chicken Chilli Momos", "Kurkure Veg Momos", "Fried Momos"],
    image: "chicken momos.jpg",
    description: "Momo lover's dream â€” 3 types of momos with dipping sauces",
    discount: 29, serves: "2-3 People"
  },
  {
    id: "combo003", name: "Veg Delight Combo",
    price: 249, originalPrice: 350,
    items: ["Paneer Masala", "Dal Makhani", "Jeera Rice", "Lachha Paratha"],
    image: "paneer masala.jpg",
    description: "Pure veg feast â€” Paneer + Dal + Rice + Paratha",
    discount: 29, serves: "2 People"
  },
  {
    id: "combo004", name: "Royal Mutton Combo",
    price: 549, originalPrice: 730,
    items: ["Mutton Biryani", "Mutton Korma", "Mutton Masala", "Jeera Rice"],
    image: "mutton biryani.jpg",
    description: "Royal mutton feast for 2 â€” Mutton Biryani + Korma + Masala + Jeera Rice",
    discount: 25, serves: "2 People"
  }
];

const COUPONS = {
  "WELCOME20": { discount: 20,  type: "percent", minOrder: 200, description: "20% off on first order" },
  "IFMH50":    { discount: 50,  type: "flat",    minOrder: 300, description: "â‚¹50 off on orders above â‚¹300" },
  "FEAST100":  { discount: 100, type: "flat",    minOrder: 500, description: "â‚¹100 off on orders above â‚¹500" },
  "MOMO10":    { discount: 10,  type: "percent", minOrder: 150, description: "10% off on momo orders" },
  "BIRYANI15": { discount: 15,  type: "percent", minOrder: 400, description: "15% off on biryani orders" }
};

if (typeof module !== "undefined") {
  module.exports = { FOOD_DATABASE, ALL_FOOD_ITEMS, BESTSELLERS, TODAYS_SPECIALS, COMBO_MEALS, COUPONS };
}

