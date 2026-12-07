// Bagasse product catalogue (sugarcane-fibre tableware).
// Content sourced from the Taha Impex bagasse catalogue. Kept in code (not Sanity)
// so the live site is untouched until the bagasse version is approved.

export const bagasseHero = {
  welcomeStatement: "Welcome to Tahum Global",
  headline: "Global Standard Exporters of Premium Bagasse Products",
  subHeadline:
    "Delivering certified quality bagasse products in bulk, trusted by international buyers.",
};

export const bagasseCategoriesIntro =
  "We export a complete range of 100% compostable bagasse tableware made from sugarcane fibre — sturdy plates, leak-resistant bowls with matching lids, and multi-compartment meal trays. Suitable for hot and cold food, and available in bulk with custom sizes and branding for food service, catering, retail and hospitality buyers worldwide.";

const img = (name) => `/bagasse/${name}.jpg`;

export const bagasseCategories = [
  {
    slug: "plates",
    headline: "Plates",
    subHeadline:
      'Round, square and multi-compartment plates from 6" to 12"',
    description:
      "Sturdy bagasse plates that handle both hot and cold foods. Suitable for every kind of meal and occasion, from snacks and desserts to full-course thalis and platters.",
    thumbnailImage: img("12-inch-regular-round-plate"),
    products: [
      {
        productTitle: "6 Inch Deep Round Plate",
        productSlug: "6-inch-deep-round-plate",
        subTitle: "Happiness on a plate",
        description: "Perfect choice for a variety of meals and combos.",
        image: img("6-inch-deep-round-plate"),
        sku: "M6RDD",
        weight: "6 Grams (± 1 Gram)",
        dimensions: "150 × 15 MM",
        packSize: "25 Pcs. / Pack | 25 × 80 Packs = 2000 Pcs. In A Box",
        uses: "Tarts, Doughnuts, Chaat, Samosa, Puff, Pastries, Cakes, Fruit Plate, Tacos, Bhujiya, Sprouts, Croissant, Cupcakes, Hot Dog, Brownies and more.",
      },
      {
        productTitle: "6 Inch Classy Snack Plate",
        productSlug: "6-inch-classy-snack-plate",
        subTitle: "Samosa Affair!",
        description:
          "A sweet-shaped tray for floaters, with a PhD in serving samosas and pastries.",
        image: img("6-inch-classy-snack-plate"),
        sku: "M6TP",
        weight: "6 Grams (± 1 Gram)",
        dimensions: "150 × 15 MM",
        packSize: "25 Pcs. / Pack | 25 × 80 Packs = 2000 Pcs. In A Box",
        uses: "Tarts, Doughnuts, Chaat, Poha, Samosa, Puff, Pastries, Cakes, Fruit Plate, Tacos, Bhujiya, Sprouts, Croissant, Cupcakes, Hot Dog, Brownies and more.",
      },
      {
        productTitle: "6 Inch Round Plate",
        productSlug: "6-inch-round-plate",
        subTitle: "Typical Party Supply",
        description:
          "From birthday parties to house warmings, from weddings to picnics, this plate is a must.",
        image: img("6-inch-round-plate"),
        sku: "M6RD",
        weight: "5.5 Grams (± 1 Gram)",
        dimensions: "150 × 13 MM",
        packSize: "25 Pcs. / Pack | 25 × 80 Packs = 2000 Pcs. In A Box",
        uses: "Tarts, Doughnuts, Chaat, Samosa, Puff, Pastries, Cakes, Fruit Plate, Tacos, Bhujiya, Sprouts, Croissant, Cupcakes, Hot Dog, Brownies and more.",
      },
      {
        productTitle: "6 Inch Square Plate",
        productSlug: "6-inch-square-plate",
        subTitle: "DoughNut Worry, Be Happy",
        description:
          "Good looks and the right curves are not earned, they are moulded.",
        image: img("6-inch-square-plate"),
        sku: "M6SP",
        weight: "6.5 Grams (± 1 Gram)",
        dimensions: "145 × 145 × 18 MM",
        packSize: "25 Pcs. / Pack | 25 × 80 Packs = 2000 Pcs. In A Box",
        uses: "Tarts, Doughnuts, Chaat, Samosa, Puff, Pastries, Cakes, Fruit Plate, Tacos, Bhujiya, Sprouts, Croissant, Cupcakes, Hot Dog, Brownies and more.",
      },
      {
        productTitle: "7 Inch Round Plate",
        productSlug: "7-inch-round-plate",
        subTitle: "Adding Love To Food",
        description:
          "The chef takes care of the taste, this plate takes care of the experience.",
        image: img("7-inch-round-plate"),
        sku: "M7RP",
        weight: "8 Grams (± 1 Gram)",
        dimensions: "175 × 15 MM",
        packSize: "25 Pcs. / Pack | 25 × 80 Packs = 2000 Pcs. In A Box",
        uses: "Pancakes, Doughnuts, Poha, Kachoris, Khaman, Snacks, Chips, Fries, Wedges, Cheese Balls, Momos, Bhel, Chaat, Kimchi, Tacos etc.",
      },
      {
        productTitle: "7 Inch Square Plate",
        productSlug: "7-inch-square-plate",
        subTitle: "The Enabler Of Happiness",
        description:
          "Some are blessed with utility and others with good looks. This plate is blessed with both.",
        image: img("7-inch-square-plate"),
        sku: "M7SP",
        weight: "8 Grams (± 1 Gram)",
        dimensions: "169 × 169 × 20 MM",
        packSize: "25 Pcs. / Pack | 25 × 80 Packs = 2000 Pcs. In A Box",
        uses: "Pancakes, Doughnuts, Poha, Kachoris, Khaman, Snacks, Chips, Fries, Wedges, Cheese Balls, Momos, Bhel, Chaat, Kimchi, Tacos etc.",
      },
      {
        productTitle: "8 Inch Deep Round Dish",
        productSlug: "8-inch-deep-round-dish",
        subTitle: "The Life Of Pie",
        description:
          "In a world full of dreams to chase, live a little and share a bite with your loved ones.",
        image: img("8-inch-deep-round-dish"),
        sku: "M8RDD",
        weight: "12 Grams (± 1 Gram)",
        dimensions: "204 × 22 MM",
        packSize: "25 Pcs. / Pack | 25 × 40 Packs = 1000 Pcs. In A Box",
        uses: "Dahi Bhalla, Biryani, Papdi Chaat, Dal-Pakwan, Sushi, Chilli Paneer, Manchurian, Pastas, Garlic Bread, Hakka Noodles and more.",
      },
      {
        productTitle: "9 Inch 3 Compartment Round Plate",
        productSlug: "9-inch-3-compartment-round-plate",
        subTitle: "Eat Well, Live Well",
        description: "An all-time favourite for starters and mini meals.",
        image: img("9-inch-3-compartment-round-plate"),
        sku: "M93CRP",
        weight: "14 Grams (± 1 Gram)",
        dimensions: "225 × 25 MM",
        packSize: "25 Pcs. / Pack | 25 × 40 Packs = 1000 Pcs. In A Box",
        uses: "Pav-Bhaji, Chaap, Tikkas, Chole-Kulcha, Poha, Momos, Paneer Tikka, Combos, Idli, Lemon Rice etc.",
      },
      {
        productTitle: "10 Inch Round Deep Dish",
        productSlug: "10-inch-round-deep-dish",
        subTitle: "Live The Green Life",
        description:
          "Meant to serve food with as much love as it took to cook it.",
        image: img("10-inch-round-deep-dish"),
        sku: "M10RD",
        weight: "17 Grams (± 2 Gram)",
        dimensions: "248 × 22 MM",
        packSize: "25 Pcs. / Pack | 25 × 40 Packs = 1000 Pcs. In A Box",
        uses: "Ravioli, Pizza, Breakfasts, Sweets, Thalis, Rice Combos, Sandwiches, Subs and more.",
      },
      {
        productTitle: "10 Inch 3 Compartment Round Plate",
        productSlug: "10-inch-3-compartment-round-plate",
        subTitle: "The Earthly Choice",
        description:
          "Sometimes we wonder who loves this plate the most: the food, the people or mother earth?",
        image: img("10-inch-3-compartment-round-plate"),
        sku: "M103CP",
        weight: "18.5 Grams (± 2 Gram)",
        dimensions: "252 × 25 MM",
        packSize: "25 Pcs. / Pack | 25 × 40 Packs = 1000 Pcs. In A Box",
        uses: "Pav-Bhaji, Starters, Uttapam, Mini Meals, Rajma Rice, Cheela, Spring Rolls, Wraps and more.",
      },
      {
        productTitle: "11 Inch Round Plate",
        productSlug: "11-inch-round-plate",
        subTitle: "In Pizza We Crust!",
        description:
          "A large plate for large meals. A perfect replacement for your everyday thali.",
        image: img("11-inch-round-plate"),
        sku: "M11RD",
        weight: "22 Grams (± 2 Gram)",
        dimensions: "272 × 21 MM",
        packSize: "25 Pcs. / Pack | 25 × 40 Packs = 1000 Pcs. In A Box",
        uses: "Thalis, Combos, Canteens, Pizza, Paratha, Khakhra, Pancakes, Noodles, Rice, Uttapam, Dosa, Fried Rice, Fish-N-Chips and more.",
      },
      {
        productTitle: "11 Inch 4 Compartment Round Plate",
        productSlug: "11-inch-4-compartment-round-plate",
        subTitle: "Inspired By Nature",
        description:
          "You are the peanut butter to my jelly, the cheese to my macaroni. A plate made for perfect pairings.",
        image: img("11-inch-4-compartment-round-plate"),
        sku: "M114CP",
        weight: "23 Grams (± 2 Gram)",
        dimensions: "272 × 26 MM",
        packSize: "25 Pcs. / Pack | 25 × 32 Packs = 800 Pcs. In A Box",
        uses: "Falafels, Wraps, Starters, Meals, Chole Bhature, Picnics, Pulao, Dosa, Mini Idli, Misal Pav and more.",
      },
      {
        productTitle: "12 Inch Regular Round Plate",
        productSlug: "12-inch-regular-round-plate",
        subTitle: "How Big? Very!",
        description:
          "A delightful choice for those who like to share meals, and it enhances your soil as much as your dining experience.",
        image: img("12-inch-regular-round-plate"),
        sku: "M12RD",
        weight: "26 Grams (± 2 Gram)",
        dimensions: "292 × 22 MM",
        packSize: "25 Pcs. / Pack | 25 × 20 Packs = 500 Pcs. In A Box",
        uses: "Paella, Wazwan, Dal-Bati-Churma, Curries And Rice, Platters, Picnics, Full Course Lunches, Falafel Salads, Baba Ganoush, Large Pizza and more.",
      },
      {
        productTitle: "12 Inch XL Plate",
        productSlug: "12-inch-xl-plate",
        subTitle: "How Big? Yes!",
        description:
          "A go-to choice for serving a grand meal in royal fashion. From Kashmir to Kanyakumari, literally.",
        image: img("12-inch-xl-plate"),
        sku: "M12XL",
        weight: "28 Grams (± 2 Gram)",
        dimensions: "304 × 22 MM",
        packSize: "25 Pcs. / Pack | 25 × 20 Packs = 500 Pcs. In A Box",
        uses: "Paella, Wazwan, Dal-Bati-Churma, Curries And Rice, Platters, Picnics, Full Course Lunches, Falafel Salads, Baba Ganoush, Large Pizza and more.",
      },
      {
        productTitle: "12 Inch 4 Compartment Round Plate",
        productSlug: "12-inch-4-compartment-round-plate",
        subTitle: "Hello To The Queen!",
        description:
          "Earthy and soulful. Good design means being good, not just looking good.",
        image: img("12-inch-4-compartment-round-plate"),
        sku: "M124CP",
        weight: "26 Grams (± 2 Gram)",
        dimensions: "292 × 28 MM",
        packSize: "25 Pcs. / Pack | 25 × 20 Packs = 500 Pcs. In A Box",
        uses: "Food Courts, Thalis, Meals And Combos, Dosa, Parathas, Meal Combos, Chole Bhature etc.",
      },
    ],
  },
  {
    slug: "bowls",
    headline: "Bowls",
    subHeadline: "110ml to 350ml bowls with matching lids",
    description:
      "Durable, leak-resistant bagasse bowls, perfect for soups, salads, curries and desserts. Available in multiple sizes with matching lids.",
    thumbnailImage: img("kiwi-150-ml-bowl"),
    products: [
      {
        productTitle: "110 ML Bowl",
        productSlug: "110-ml-bowl",
        subTitle: "Life is too short to skip dessert!",
        description:
          "A brand new style to serve your desserts. Use it for curd, curries, dips or sweets to enhance the experience.",
        image: img("110-ml-bowl"),
        sku: "M110B",
        weight: "3.5 Grams (± 1 Gram)",
        dimensions: "95 × 84 × 31 MM",
        packSize: "25 Pcs. / Pack | 25 × 120 Packs = 3000 Pcs. In A Box",
        uses: "Paani Poori, Halwa, Gulab Jamun, Ice-Creams, Puddings, Dips, Yoghurt, Raita, Dal and more.",
      },
      {
        productTitle: "Kiwi 150 ML Bowl",
        productSlug: "kiwi-150-ml-bowl",
        subTitle: "A Sweet Indulgence",
        description:
          "A signature design, now used across the nation. A must-have for your sweet treats.",
        image: img("kiwi-150-ml-bowl"),
        sku: "MKIWI",
        weight: "4.2 Grams (± 1 Gram)",
        dimensions: "97 × 97 × 36 MM",
        packSize: "25 Pcs. / Pack | 25 × 120 Packs = 3000 Pcs. In A Box",
        uses: "Rabri, Raita, Gulab Jamun, Ice Cream, Fruit Cream, Shrikhand, Rasmalai, Halwa, Dal Makhni, Sprouts, Guacamole, Mishti Doi, Peanut Masala etc.",
      },
      {
        productTitle: "Mango 175 ML Bowl",
        productSlug: "mango-175-ml-bowl",
        subTitle: "Bowl with a soul",
        description: "A classic bowl with a knack for winning hearts.",
        image: img("mango-175-ml-bowl"),
        sku: "MMANGO",
        weight: "5 Grams (± 1 Gram)",
        dimensions: "107 × 36 MM",
        packSize: "25 Pcs. / Pack | 25 × 120 Packs = 3000 Pcs. In A Box",
        uses: "Raita, Gulab Jamun, Ice Cream, Fruit Cream, Rasmalai, Halwa, Dals, Sprouts, Fruit Chaat, Guacamole, Kachumbar Salad etc.",
      },
      {
        productTitle: "180 ML Round Bowl",
        productSlug: "180-ml-round-bowl",
        subTitle: "Time Tested Perfection",
        description: "A timeless design for an assortment of foods.",
        image: img("180-ml-round-bowl"),
        sku: "M180RB",
        weight: "5 Grams (± 1 Gram)",
        dimensions: "117 × 32 MM",
        packSize: "25 Pcs. / Pack | 25 × 120 Packs = 3000 Pcs. In A Box",
        uses: "Rabri, Raita, Gulab Jamun, Ice Cream, Fruit Cream, Shrikhand, Rasmalai, Halwa, Dal Makhni, Sprouts, Fruit Chaat, Guacamole, Mishti Doi etc.",
      },
      {
        productTitle: "240 ML Round Bowl",
        productSlug: "240-ml-round-bowl",
        subTitle: "Have some more!!",
        description:
          "Big, tall and handsome. This bowl serves perfectly, from sundaes to soups.",
        image: img("240-ml-round-bowl"),
        sku: "M240RB",
        weight: "6.8 Grams (± 1 Gram)",
        dimensions: "109 × 44 MM",
        packSize: "25 Pcs. / Pack | 25 × 80 Packs = 2000 Pcs. In A Box",
        uses: "Khichdi, Kaanji Vada, Sabudana Khichdi, Quinoa, Curries, Chole, Rajma, Ice-Cream, Vada Sambhar, Idli Chutney, Mini Idlis, Khandvi, Khaman, Chole Tikki.",
      },
      {
        productTitle: "350 ML Round Bowl",
        productSlug: "350-ml-round-bowl",
        subTitle: "Life is short.. but this bowl is large!",
        description: "The perfect choice for a variety of meals and combos.",
        image: img("350-ml-round-bowl"),
        sku: "M350RB",
        weight: "8 Grams (± 1 Gram)",
        dimensions: "145 × 36 MM",
        packSize: "25 Pcs. / Pack | 25 × 60 Packs = 1500 Pcs. In A Box",
        uses: "Curd Rice, Rice Bowls, Lasagna, Curries, Salads, Nachos, Dahi Bhalla, Kadhi Kachori, Raj Kachori, Poha, Bhelpuri, Aloo Tikki, Fried Rice, Noodles.",
      },
      {
        productTitle: "350 ML Lid",
        productSlug: "350-ml-lid",
        subTitle: "I Am A Lid",
        description:
          "A snug-fitting lid for the 350 ML Round Bowl, ideal for takeaway and delivery.",
        image: img("350-ml-lid"),
        sku: "M350RL",
        weight: "9 Grams (± 1 Gram)",
        dimensions: "150 × 14 MM",
        packSize: "25 Pcs. / Pack | 25 × 60 Packs = 1500 Pcs. In A Box",
        uses: "Covers the 350 ML Round Bowl for takeaways, deliveries and storage.",
      },
    ],
  },
  {
    slug: "trays",
    headline: "Trays",
    subHeadline: "3–5 compartment trays, rectangle and square meal trays",
    description:
      "Multi-compartment bagasse trays ideal for serving complete meals. Perfect for food service, catering, institutions and takeaway.",
    thumbnailImage: img("5-compartment-xl-meal-tray"),
    products: [
      {
        productTitle: "3 Compartment Square Meal Tray",
        productSlug: "3-compartment-square-meal-tray",
        subTitle: "Packed With Love!",
        description: "Pack your love in these amazing trays.",
        image: img("3-compartment-square-meal-tray"),
        sku: "M3CMT",
        weight: "26 Grams (± 2 Gram)",
        dimensions: "208 × 170 × 44 MM",
        packSize: "25 Pcs. / Pack | 25 × 40 Packs = 1000 Pcs. In A Box",
        uses: "Picnics, Takeaways, Weddings, Travel Food, Meals, Deliveries and much more.",
      },
      {
        productTitle: "3 Compartment Square Meal Tray Lid",
        productSlug: "3-compartment-square-meal-tray-lid",
        subTitle: "I Am A Lid Too.",
        description:
          "A matching lid for the 3 Compartment Square Meal Tray, keeping meals secure in transit.",
        image: img("3-compartment-square-meal-tray-lid"),
        sku: "M3CMTL",
        weight: "19 Grams (± 2 Gram)",
        dimensions: "210 × 172 × 15 MM",
        packSize: "25 Pcs. / Pack | 25 × 40 Packs = 1000 Pcs. In A Box",
        uses: "Covers the 3 Compartment Square Meal Tray for takeaways, deliveries and travel food.",
      },
      {
        productTitle: "3 Compartment Rectangle Meal Tray",
        productSlug: "3-compartment-rectangle-meal-tray",
        subTitle: "Making Everyday Meals Extraordinary.",
        description:
          "Perfect for serving wholesome and comforting mini-meals. Just the right size for munchies!",
        image: img("3-compartment-rectangle-meal-tray"),
        sku: "M3CRT",
        weight: "18 Grams (± 2 Gram)",
        dimensions: "235 × 208 × 25 MM",
        packSize: "25 Pcs. / Pack | 25 × 40 Packs = 1000 Pcs. In A Box",
        uses: "Pav-Bhaji, Starters, Uttapam, Mini Meals, Rajma Rice, Cheela, Spring Rolls, Wraps and more.",
      },
      {
        productTitle: "4 Compartment Rectangle Meal Tray",
        productSlug: "4-compartment-rectangle-meal-tray",
        subTitle: "Me + Food = Love",
        description:
          "No cape or mask, but superpowers to make every meal extraordinary.",
        image: img("4-compartment-rectangle-meal-tray"),
        sku: "M4CRT",
        weight: "30 Grams (± 2 Gram)",
        dimensions: "290 × 245 × 30 MM",
        packSize: "25 Pcs. / Pack | 25 × 20 Packs = 500 Pcs. In A Box",
        uses: "Dosa, Chole Bhature, Indian Meals, Combos etc.",
      },
      {
        productTitle: "5 Compartment Regular Meal Tray",
        productSlug: "5-compartment-regular-meal-tray",
        subTitle: "Feast with the best!",
        description:
          "For those who love variety in their food, making every dining experience a wholesome one.",
        image: img("5-compartment-regular-meal-tray"),
        sku: "M5CMT",
        weight: "30 Grams (± 2 Gram)",
        dimensions: "250 × 200 × 40 MM",
        packSize: "25 Pcs. / Pack | 25 × 20 Packs = 500 Pcs. In A Box",
        uses: "Large Meals, Picnics, Food Courts, Hospitals, Institutes, Cafeterias, Schools, Offices etc.",
      },
      {
        productTitle: "5 Compartment XL Meal Tray",
        productSlug: "5-compartment-xl-meal-tray",
        subTitle: "The G.O.A.T.",
        description:
          "A promise to serve your hearty meal on the healthiest plate ever.",
        image: img("5-compartment-xl-meal-tray"),
        sku: "M5CXL",
        weight: "32 Grams (± 2 Gram)",
        dimensions: "296 × 243 × 32 MM",
        packSize: "25 Pcs. / Pack | 25 × 20 Packs = 500 Pcs. In A Box",
        uses: "Large Meals, Picnics, Food Courts, Dal Baati Churma, Chinese Thali, Indian Thali, South Indian Thali etc.",
      },
      {
        productTitle: "6 × 6 Inch Square Clamshell Box",
        productSlug: "6x6-inch-square-clamshell-box",
        subTitle: "Older than the universe!",
        description:
          "Much more than a burger box: compostable, kind to the soil and free of harmful chemicals.",
        image: img("6x6-inch-square-clamshell-box"),
        sku: "M6SCS",
        weight: "22 Grams (± 2 Gram)",
        dimensions: "304 × 150 × 40 MM",
        packSize: "25 Pcs. / Pack | 25 × 20 Packs = 500 Pcs. In A Box",
        uses: "Cakes, Pastries, Burgers, Fries, Sandwiches, Salads etc.",
      },
    ],
  },
];

export const getBagasseCategory = (slug) =>
  bagasseCategories.find((c) => c.slug === slug);

export const getBagasseProduct = (categorySlug, productSlug) =>
  getBagasseCategory(categorySlug)?.products.find(
    (p) => p.productSlug === productSlug
  );

export const getAllBagasseProducts = () =>
  bagasseCategories.flatMap((cat) =>
    cat.products.map((p) => ({
      ...p,
      thumbnailImage: p.image,
      categoryName: cat.headline,
      categorySlug: cat.slug,
    }))
  );
