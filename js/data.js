/* =========================================================
   GOLDEN WOK — single source of content
   Edit names, prices, dishes, hours, offers and nights here.
   ========================================================= */
const GW = {
  brand: {
    name: "Golden Wok",
    tagline: "Chinese Kitchen by the Sea",
    phone: "+91 98765 43210",
    email: "hello@goldenwok.example",
    address: "12 Marine Drive, Bandra West, Mumbai 400050",
    instagram: "https://instagram.com",
    maps: "https://maps.google.com",
    currency: "₹"
  },

  /* 0 = Sunday … 6 = Saturday. closed: true greys the day out. */
  hours: {
    0: { open: "12:00", close: "23:30" },
    1: { closed: true },
    2: { open: "12:00", close: "23:00" },
    3: { open: "12:00", close: "23:00" },
    4: { open: "12:00", close: "23:00" },
    5: { open: "12:00", close: "00:30" },
    6: { open: "12:00", close: "00:30" }
  },

  ticker: [
    "Sunset tables open from 5:45 pm",
    "Private beach cabanas for celebrations",
    "Tea pairing menu now pouring",
    "Live wok station every evening",
    "Dim sum brunch · Saturday & Sunday",
    "Golden hour at the bar · 5–7 pm"
  ],

  /* The 8 dishes on the rotating hero table.
     `a` is the angle on the table (set by JS if omitted). */
  signature: [
    {
      id: "xlb", name: "Truffle Xiao Long Bao", cn: "小笼包",
      category: "Dim Sum", price: 595,
      desc: "Six soup dumplings, eighteen pleats each, a shaving of black truffle and ginger vinegar.",
      img: "assets/images/dish-xlb.jpg",
      ingredients: ["🥟", "🌶️", "⭐", "🧄", "🍋", "🌿"]
    },
    {
      id: "wontons", name: "Red Oil Wontons", cn: "红油抄手",
      category: "Dim Sum", price: 475,
      desc: "Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts, sesame, spring onion.",
      img: "assets/images/dish-wontons.jpg",
      ingredients: ["🌶️", "🥜", "🧄", "🌿", "⭐", "🍋"]
    },
    {
      id: "kungpao", name: "Kung Pao Prawns", cn: "宫保虾",
      category: "From the Wok", price: 895,
      desc: "Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.",
      img: "assets/images/dish-kungpao-hd.jpg",
      ingredients: ["🍤", "🌶️", "🥜", "⭐", "🧄", "🍋"]
    },
    {
      id: "greens", name: "Fire-Tossed Greens", cn: "炝炒青菜",
      category: "From the Wok", price: 395,
      desc: "Baby pak choi charred in the wok with golden garlic and a whisper of dried chilli.",
      img: "assets/images/dish-greens.jpg",
      ingredients: ["🥬", "🧄", "🌶️", "⭐", "🍋", "🌿"]
    },
    {
      id: "duck", name: "Cantonese Roast Duck", cn: "广式烧鸭",
      category: "From the Roast", price: 1095,
      desc: "Half duck, mahogany lacquer, plum sauce, cucumber and spring-onion batons.",
      img: "assets/images/dish-duck.jpg",
      ingredients: ["🦆", "🍋", "🌿", "⭐", "🌶️", "🧄"]
    },
    {
      id: "dandan", name: "Dan Dan Noodles", cn: "担担面",
      category: "Noodles & Rice", price: 545,
      desc: "Red chilli-sesame sauce, crisp minced chicken, peanuts, spring onion and bok choy.",
      img: "assets/images/dish-dandan.jpg",
      ingredients: ["🍜", "🌶️", "🥜", "🌿", "⭐", "🍋"]
    },
    {
      id: "friedrice", name: "Prawn Wok Fried Rice", cn: "虾仁炒饭",
      category: "Noodles & Rice", price: 645,
      desc: "Smoky jasmine rice, egg, pink prawns, spring onion and a spoon of XO sauce.",
      img: "assets/images/dish-friedrice.jpg",
      ingredients: ["🍚", "🍤", "🥚", "🌿", "⭐", "🍋"]
    },
    {
      id: "mango", name: "Mango Pomelo Sago", cn: "杨枝甘露",
      category: "Something Sweet", price: 395,
      desc: "Mango cream, sago pearls, pomelo, mango cubes and a small mint leaf.",
      img: "assets/images/dish-mango.jpg",
      ingredients: ["🥭", "🍋", "🌿", "⭐", "🥥", "🍊"]
    }
  ],

  tableCategories: ["To start", "From the wok", "From the roast", "Noodles & rice", "Something sweet"],

  /* Build-your-own-table list. Images are shared with the hero set. */
  tableDishes: [
    { id: "xlb", name: "Truffle Xiao Long Bao", category: "To start", price: 595, desc: "Six soup dumplings, eighteen pleats each, a shaving of black truffle.", img: "assets/images/dish-xlb.jpg" },
    { id: "har-gow", name: "Crystal Prawn Har Gow", category: "To start", price: 545, desc: "Translucent wheat-starch skin, bamboo shoot, whole prawn.", img: "assets/images/dish-xlb.jpg" },
    { id: "wontons", name: "Red Oil Wontons", category: "To start", price: 475, desc: "Silky pork wontons in Sichuan chilli oil and black vinegar.", img: "assets/images/dish-wontons.jpg" },
    { id: "spring-rolls", name: "Crispy Spring Rolls", category: "To start", price: 345, desc: "Golden rolls of cabbage, carrot and glass noodles, sweet chilli dip.", img: "assets/images/dish-wontons.jpg" },
    { id: "potstickers", name: "Golden Pot Stickers", category: "To start", price: 445, desc: "Pan-crisped, lacy base, sesame soy dip.", img: "assets/images/dish-xlb.jpg" },

    { id: "kungpao", name: "Kung Pao Prawns", category: "From the wok", price: 895, desc: "Tiger prawns, dried chillies, cashews and numbing Sichuan pepper.", img: "assets/images/dish-kungpao-hd.jpg" },
    { id: "greens", name: "Fire-Tossed Greens", category: "From the wok", price: 395, desc: "Baby pak choi charred in the wok with golden garlic.", img: "assets/images/dish-greens.jpg" },
    { id: "pepper-beef", name: "Black Pepper Beef", category: "From the wok", price: 745, desc: "Wok-seared tenderloin, cracked pepper, onion and spring onion.", img: "assets/images/combo-wok.jpg" },
    { id: "mapo", name: "Mapo Tofu", category: "From the wok", price: 525, desc: "Silken tofu, fermented bean, chilli oil and toasted peppercorn.", img: "assets/images/combo-sharing.jpg" },
    { id: "chilli-prawns", name: "Chilli Garlic Prawns", category: "From the wok", price: 825, desc: "Whole prawns tossed with garlic, chilli and coriander stem.", img: "assets/images/dish-kungpao-hd.jpg" },

    { id: "duck", name: "Cantonese Roast Duck", category: "From the roast", price: 1095, desc: "Half duck, mahogany lacquer, plum sauce and spring onion.", img: "assets/images/dish-duck.jpg" },
    { id: "char-siu", name: "Char Siu Pork", category: "From the roast", price: 675, desc: "Honey-glazed shoulder, charred at the edges, mustard greens.", img: "assets/images/dish-duck.jpg" },
    { id: "five-spice", name: "Crispy Five-Spice Chicken", category: "From the roast", price: 625, desc: "Half chicken, crackling skin, Sichuan salt and lime.", img: "assets/images/dish-duck.jpg" },
    { id: "pork-belly", name: "Roast Pork Belly", category: "From the roast", price: 695, desc: "Crisp crackling, pickled cucumber, hoisin.", img: "assets/images/dish-duck.jpg" },

    { id: "dandan", name: "Dan Dan Noodles", category: "Noodles & rice", price: 545, desc: "Red chilli-sesame sauce, crisp minced chicken, peanuts, bok choy.", img: "assets/images/dish-dandan.jpg" },
    { id: "friedrice", name: "Prawn Wok Fried Rice", category: "Noodles & rice", price: 645, desc: "Smoky jasmine rice, egg, pink prawns and XO sauce.", img: "assets/images/dish-friedrice.jpg" },
    { id: "beef-noodles", name: "Hand-Pulled Beef Noodles", category: "Noodles & rice", price: 625, desc: "Slow braised beef, star anise broth, hand-pulled noodles.", img: "assets/images/dish-dandan.jpg" },
    { id: "xo-noodles", name: "XO Seafood Noodles", category: "Noodles & rice", price: 725, desc: "Prawn, scallop, XO sauce and thin egg noodles.", img: "assets/images/dish-friedrice.jpg" },
    { id: "garlic-noodles", name: "Garlic Chilli Noodles", category: "Noodles & rice", price: 425, desc: "Springy noodles, garlic oil, chilli crisp and coriander.", img: "assets/images/dish-dandan.jpg" },

    { id: "mango", name: "Mango Pomelo Sago", category: "Something sweet", price: 395, desc: "Mango cream, sago pearls, pomelo and mint.", img: "assets/images/dish-mango.jpg" },
    { id: "mochi", name: "Black Sesame Mochi", category: "Something sweet", price: 345, desc: "Soft rice cake, toasted sesame, salted cream.", img: "assets/images/dish-mango.jpg" },
    { id: "lychee", name: "Lychee Sorbet", category: "Something sweet", price: 295, desc: "Lychee, lime and a pinch of pink salt.", img: "assets/images/dish-mango.jpg" },
    { id: "custard", name: "Caramel Custard Tart", category: "Something sweet", price: 325, desc: "Flaky pastry, burnt caramel, sea salt.", img: "assets/images/dish-mango.jpg" }
  ],

  combos: [
    {
      tag: "Chef's pick", name: "Dim Sum Party Box", sub: "4 baskets · 2 teas · for 2",
      rating: "4.9", reviews: "3.8k", oldPrice: 2190, price: 1690, save: 490,
      img: "assets/images/combo-dimsum.jpg", alt: "Bamboo steamers of dim sum"
    },
    {
      tag: "Signature", name: "Roast Duck Feast", sub: "Half duck · fried rice · 2 cocktails",
      rating: "4.9", reviews: "2.1k", oldPrice: 3450, price: 2750, save: 700,
      img: "assets/images/combo-duck.jpg", alt: "Cantonese roast duck"
    },
    {
      tag: "Date night", name: "Wok & Spritz for Two", sub: "2 wok mains · noodles · 2 spritz",
      rating: "4.8", reviews: "1.6k", oldPrice: 2690, price: 2190, save: 500,
      img: "assets/images/combo-wok.jpg", alt: "Wok fire at the pass"
    },
    {
      tag: "Group", name: "Sunset Table for Six", sub: "Hotpot · 6 mains · pitcher",
      rating: "5.0", reviews: "940", oldPrice: 8900, price: 6990, save: 1910,
      img: "assets/images/combo-sharing.jpg", alt: "Sharing dishes on a table"
    }
  ],

  dining: [
    { name: "Roast Duck", img: "assets/images/dish-duck.jpg", alt: "Cantonese roast duck" },
    { name: "Dim Sum", img: "assets/images/dining-dimsum.jpg", alt: "Dim sum in a bamboo steamer" },
    { name: "Wok Station", img: "assets/images/kitchen-fire.jpg", alt: "Wok fire in the kitchen" },
    { name: "Hand-Pulled Noodles", img: "assets/images/dish-dandan.jpg", alt: "Hand-pulled noodles" },
    { name: "Oolong Service", img: "assets/images/cocktail-oolong.jpg", alt: "Oolong tea and cocktail service" },
    { name: "Sichuan Pantry", img: "assets/images/combo-sharing.jpg", alt: "Sichuan sharing dishes" },
    { name: "Dumpling Bar", img: "assets/images/dish-xlb.jpg", alt: "Xiao long bao" },
    { name: "The Bar", img: "assets/images/night-redroom.jpg", alt: "Cocktails at the bar" },
    { name: "Long Tables", img: "assets/images/restaurant-interior.jpg", alt: "Long tables in the dining room" }
  ],

  cocktails: [
    { name: "Neon Sour", notes: "gin · yuzu · beetroot", price: 545, img: "assets/images/cocktail-neon.jpg", alt: "Neon Sour cocktail" },
    { name: "Jasmine Negroni", notes: "gin · jasmine · Campari", price: 595, img: "assets/images/cocktail-negroni.jpg", alt: "Jasmine Negroni cocktail" },
    { name: "Oolong Fashioned", notes: "whisky · oolong · orange", price: 625, img: "assets/images/cocktail-oolong.jpg", alt: "Oolong Fashioned cocktail" },
    { name: "Yuzu Sunset", notes: "tequila · yuzu · chilli", price: 575, img: "assets/images/cocktail-yuzu.jpg", alt: "Yuzu Sunset cocktail" },
    { name: "Red Room", notes: "vodka · lychee · rose", price: 525, img: "assets/images/night-redroom.jpg", alt: "Red Room cocktail" },
    { name: "Sichuan Rita", notes: "tequila · blood orange · chilli salt", price: 565, img: "assets/images/night-rita.jpg", alt: "Sichuan Rita cocktail" },
    { name: "Late Night", notes: "rum · plum · lime", price: 495, img: "assets/images/night-late.jpg", alt: "Late Night cocktail" },
    { name: "Gold Rush", notes: "bourbon · honey · lemon", price: 585, img: "assets/images/night-neon.jpg", alt: "Gold Rush cocktail" }
  ],

  offers: [
    {
      kicker: "Hand-folded", title: "Dim Sum", title2: "Brunch Feast", script: "Saturday & Sunday",
      note: "24/7 home delivery", cta: "Order now", save: "UP TO SAVE 30% OFF",
      img: "assets/images/offer-dimsum.jpg", alt: "Bamboo steamer of xiao long bao"
    },
    {
      kicker: "Golden hour", title: "Two-for-One", title2: "Cocktails", script: "Every day · 5–7 pm",
      note: "At the bar only", cta: "Reserve a stool", save: "2-FOR-1",
      img: "assets/images/cocktail-negroni.jpg", alt: "Negroni cocktails"
    },
    {
      kicker: "Chef's table", title: "Roast Duck", title2: "Feast for Four", script: "Friday & Saturday",
      note: "Carved at the table", cta: "Book the feast", save: "SAVE ₹1,500",
      img: "assets/images/combo-duck.jpg", alt: "Roast duck feast"
    }
  ],

  menu: [
    {
      chapter: "Cover", cn: "菜单", kicker: "The Menu", title: "Golden Wok", title2: "欢迎",
      subtitle: "Chinese kitchen by the sea. Wok hei, dim sum and a long list of cocktails.",
      photo: "assets/images/linen-tile.jpg", cover: true,
      intro: "Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.",
      items: []
    },
    {
      chapter: "Dim Sum", cn: "点心", kicker: "Chapter I", title: "Dim Sum", title2: "点心",
      subtitle: "Folded by hand every morning, steamed to order",
      photo: "assets/images/menu-dimsum.jpg",
      items: [
        { name: "Truffle Xiao Long Bao", desc: "Soup dumplings, black truffle, ginger vinegar", price: 595, veg: false },
        { name: "Crystal Prawn Har Gow", desc: "Translucent wheat-starch skin, bamboo shoot", price: 545, veg: false },
        { name: "Red Oil Wontons", desc: "Pork & chive, Sichuan chilli oil, black vinegar", price: 475, veg: false },
        { name: "Golden Pot Stickers", desc: "Pan-crisped, lacy base, sesame soy dip", price: 445, veg: true },
        { name: "Jade Spinach Dumplings", desc: "Water chestnut, shiitake, glass noodle", price: 425, veg: true }
      ]
    },
    {
      chapter: "From the Wok", cn: "镬气", kicker: "Chapter II", title: "From the Wok", title2: "镬气",
      subtitle: "Breath of the wok, fire at 400°",
      photo: "assets/images/kitchen-fire.jpg",
      items: [
        { name: "Kung Pao Prawns", desc: "Tiger prawns, dried chilli, cashew, peppercorn", price: 895, veg: false },
        { name: "Fire-Tossed Greens", desc: "Baby pak choi, golden garlic, dried chilli", price: 395, veg: true },
        { name: "Black Pepper Beef", desc: "Wok-seared tenderloin, cracked pepper, onion", price: 745, veg: false },
        { name: "Mapo Tofu", desc: "Silken tofu, fermented bean, chilli oil", price: 525, veg: true },
        { name: "Chilli Garlic Prawns", desc: "Whole prawns, garlic, chilli, coriander stem", price: 825, veg: false }
      ]
    },
    {
      chapter: "Roast", cn: "烧味", kicker: "Chapter III", title: "Roast", title2: "烧味",
      subtitle: "Lacquered overnight, carved to order",
      photo: "assets/images/combo-duck.jpg",
      items: [
        { name: "Cantonese Roast Duck", desc: "Half duck, plum sauce, cucumber, spring onion", price: 1095, veg: false },
        { name: "Char Siu Pork", desc: "Honey-glazed shoulder, charred edges, mustard greens", price: 675, veg: false },
        { name: "Crispy Five-Spice Chicken", desc: "Half chicken, crackling skin, Sichuan salt, lime", price: 625, veg: false },
        { name: "Roast Pork Belly", desc: "Crisp crackling, pickled cucumber, hoisin", price: 695, veg: false }
      ]
    },
    {
      chapter: "Noodles & Rice", cn: "面饭", kicker: "Chapter IV", title: "Noodles & Rice", title2: "面饭",
      subtitle: "Pulled, tossed and fired to order",
      photo: "assets/images/dish-dandan.jpg",
      items: [
        { name: "Dan Dan Noodles", desc: "Chilli-sesame sauce, minced chicken, peanuts", price: 545, veg: false },
        { name: "Prawn Wok Fried Rice", desc: "Jasmine rice, egg, prawn, XO sauce", price: 645, veg: false },
        { name: "Hand-Pulled Beef Noodles", desc: "Braised beef, star anise broth", price: 625, veg: false },
        { name: "XO Seafood Noodles", desc: "Prawn, scallop, XO sauce, egg noodles", price: 725, veg: false },
        { name: "Garlic Chilli Noodles", desc: "Garlic oil, chilli crisp, coriander", price: 425, veg: true }
      ]
    },
    {
      chapter: "Bar & Tea", cn: "茶酒", kicker: "Chapter V", title: "Bar & Tea", title2: "茶酒",
      subtitle: "Cocktails with a Chinese pantry",
      photo: "assets/images/cocktail-oolong.jpg",
      items: [
        { name: "Neon Sour", desc: "Gin, yuzu, beetroot, egg white", price: 545, veg: true },
        { name: "Jasmine Negroni", desc: "Gin, jasmine, Campari, vermouth", price: 595, veg: true },
        { name: "Oolong Fashioned", desc: "Whisky, oolong, orange, bitters", price: 625, veg: true },
        { name: "Yuzu Sunset", desc: "Tequila, yuzu, chilli, soda", price: 575, veg: true },
        { name: "Tea Pairing", desc: "Three teas, poured at the table", price: 495, veg: true }
      ]
    },
    {
      chapter: "Tasting", cn: "品鉴", kicker: "Chapter VI", title: "Tasting", title2: "品鉴",
      subtitle: "The full journey, eight courses",
      photo: "assets/images/combo-sharing.jpg",
      items: [
        { name: "Golden Wok Tasting", desc: "Eight courses, two hours, chef's choice", price: 2495, veg: false },
        { name: "Vegetarian Tasting", desc: "Eight courses, market vegetables, tofu", price: 1995, veg: true },
        { name: "Wine Pairing", desc: "Four glasses chosen for the menu", price: 1495, veg: true },
        { name: "Tea Pairing", desc: "Three teas, poured at the table", price: 495, veg: true }
      ]
    }
  ],

  nights: [
    { day: "Friday", name: "Sunset Sessions", when: "Friday · from 5:45 pm", category: "Sunset deck", desc: "Golden hour, vinyl and lychee spritz on the deck.", img: "assets/images/sunset-deck.jpg", alt: "Sunset on the deck" },
    { day: "Friday", name: "Neon Fridays", when: "Friday · from 9 pm", category: "The bar", desc: "Late-night Cantonese disco and neon sours.", img: "assets/images/night-neon.jpg", alt: "Neon night at the bar" },
    { day: "Wednesday", name: "Ladies Night", when: "Wednesday · from 8 pm", category: "The lounge", desc: "Half-price cocktails and a DJ set from nine.", img: "assets/images/night-redroom.jpg", alt: "Cocktails in the lounge" },
    { day: "Saturday", name: "Live Sets", when: "Saturday · from 8 pm", category: "Long tables", desc: "Jazz trio, dim sum and whiskey highballs.", img: "assets/images/night-late.jpg", alt: "Live music and dinner" },
    { day: "Thursday", name: "Red Room", when: "Thursday · from 9 pm", category: "The lounge", desc: "Sichuan ritas and a red-lit lounge.", img: "assets/images/night-rita.jpg", alt: "Red-lit lounge" },
    { day: "Sunday", name: "Sunday Slow", when: "Sunday · 12–4 pm", category: "Terrace", desc: "Tea, dumplings and an unhurried afternoon.", img: "assets/images/night-purple.jpg", alt: "Sunday afternoon" }
  ],

  zones: [
    { id: "bar", name: "Bar counter", note: "Front-row seats to the shaker", img: "assets/images/night-redroom.jpg" },
    { id: "terrace", name: "Terrace", note: "Sea breeze, linen and low light", img: "assets/images/terrace-beach.jpg" },
    { id: "lounge", name: "Lounge", note: "Velvet booths for long conversations", img: "assets/images/bar-lounge.jpg" },
    { id: "deck", name: "Sunset deck", note: "Golden hour, toes in the sand", img: "assets/images/sunset-deck.jpg" }
  ]
};

window.GW_DATA = GW;
