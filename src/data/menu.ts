export interface MenuItem {
  name: string;
  desc: string;
  price: string;
  image?: string;
  preparation: string;
  ingredients: string[];
  pairing: string;
  pairingNote: string;
}

export interface Category {
  name: string;
  description: string;
  items: MenuItem[];
}

export const categories: Category[] = [
  {
    name: "Antipasti",
    description:
      "The warm-up. Small plates that set the tone — shareable, snackable, and designed to get the table talking before the main event.",
    items: [
      {
        name: "Bruschetta Classica",
        desc: "Toasted ciabatta, heirloom tomatoes, fresh basil, aged balsamic",
        price: "$14",
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=400&fit=crop",
        preparation:
          "House-baked ciabatta, sliced thick and charred over open flame. Topped with marinated heirloom tomatoes, hand-torn basil, good olive oil, and a hit of aged balsamic. Simple, but the kind of simple that's hard to pull off — every ingredient has to be perfect.",
        ingredients: ["House-baked ciabatta", "Heirloom tomatoes", "Fresh basil", "Extra virgin olive oil", "Aged balsamic vinegar", "Garlic", "Sea salt"],
        pairing: "Prosecco or Pinot Grigio",
        pairingNote: "Cold Prosecco is the move here — the bubbles and acidity lift the sweet tomatoes. A crisp Pinot Grigio works too if you want something still.",
      },
      {
        name: "Burrata e Prosciutto",
        desc: "Creamy burrata, San Daniele prosciutto, arugula, truffle honey",
        price: "$18",
        image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&h=400&fit=crop",
        preparation:
          "Fresh burrata pulled that morning, served at room temperature so it spills when you cut into it. Paired with 18-month San Daniele prosciutto, peppery arugula, and a drizzle of black truffle honey. This is the one people take photos of.",
        ingredients: ["Fresh burrata", "San Daniele prosciutto (18-month aged)", "Wild arugula", "Black truffle honey", "Extra virgin olive oil", "Flaky sea salt", "Cracked black pepper"],
        pairing: "Rosé or Lambrusco",
        pairingNote: "Dry Rosé is the clean pick. But honestly, a sparkling Lambrusco with this is kind of unbeatable — the fizz cuts right through the richness.",
      },
      {
        name: "Calamari Fritti",
        desc: "Lightly fried calamari, lemon aioli, marinara",
        price: "$16",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=400&fit=crop",
        preparation:
          "Fresh calamari, dusted in seasoned flour and semolina, fried to order in 90 seconds flat. The coating shatters, the squid stays tender. Served with house-made lemon aioli and our San Marzano marinara. Don't let it sit — eat it hot.",
        ingredients: ["Fresh calamari", "Semolina flour", "All-purpose flour", "Lemon", "Garlic aioli", "San Marzano tomato marinara", "Fresh parsley", "Olive oil"],
        pairing: "Vermentino or Aperol Spritz",
        pairingNote: "Vermentino has this salty, mineral thing that just works with fried seafood. Or go Aperol Spritz — bitter-sweet, cold, and honestly the perfect aperitivo vibe.",
      },
      {
        name: "Carpaccio di Manzo",
        desc: "Thinly sliced beef, capers, arugula, shaved Parmigiano",
        price: "$19",
        image: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=400&fit=crop",
        preparation:
          "Prime beef tenderloin, sliced razor-thin and fanned across a chilled plate. Dressed tableside with Sicilian olive oil, briny capers, lemon, wild arugula, and generous shavings of 24-month Parmigiano. Clean, bold, and light enough to not slow you down.",
        ingredients: ["Prime beef tenderloin", "Capers", "Wild arugula", "Parmigiano-Reggiano (24-month)", "Sicilian extra virgin olive oil", "Lemon juice", "Flaky sea salt", "Black pepper"],
        pairing: "Chianti Classico or Barbera d'Asti",
        pairingNote: "Chianti with its earthy cherry notes is a natural fit for raw beef. Barbera's brighter acidity keeps things fresh if you want something lighter.",
      },
    ],
  },
  {
    name: "Primi",
    description:
      "Handmade pastas and risottos — the heart of what we do. Every noodle is rolled in-house, every sauce is built from scratch. This is where we show off.",
    items: [
      {
        name: "Tagliatelle al Ragù",
        desc: "House-made tagliatelle, slow-braised Bolognese, Pecorino",
        price: "$24",
        image: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?w=400&h=400&fit=crop",
        preparation:
          "Tagliatelle rolled by hand every morning from '00' flour and farm eggs, cut wide so it holds the sauce. The ragù is a five-hour braise — beef, pork, and veal with soffritto, San Marzano tomatoes, and a splash of milk for body. Finished with aged Pecorino. This one's non-negotiable.",
        ingredients: ["'00' flour", "Farm-fresh eggs", "Ground beef, pork, and veal", "San Marzano tomatoes", "Soffritto (carrot, celery, onion)", "Whole milk", "Red wine", "Pecorino Romano"],
        pairing: "Sangiovese or Barolo",
        pairingNote: "Sangiovese is the classic play — rustic, earthy, built for Bolognese. If you're going big, Barolo takes this plate to another level.",
      },
      {
        name: "Risotto ai Funghi",
        desc: "Arborio rice, wild mushrooms, truffle oil, Parmigiano",
        price: "$26",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=400&fit=crop",
        preparation:
          "Carnaroli rice toasted in butter and shallots, then built up with mushroom broth — 18 minutes of constant stirring, no shortcuts. Porcini, chanterelle, and oyster mushrooms are sautéed in brown butter and folded in. Finished with white truffle oil and Parmigiano. Creamy, earthy, kind of addictive.",
        ingredients: ["Carnaroli rice", "Wild porcini mushrooms", "Chanterelle mushrooms", "Oyster mushrooms", "Mushroom broth", "Shallots", "Butter", "White truffle oil", "Parmigiano-Reggiano", "White wine"],
        pairing: "Nebbiolo or oaked Chardonnay",
        pairingNote: "Nebbiolo's earthy, forest-floor quality mirrors the mushrooms perfectly. Oaked Chardonnay brings a buttery richness that matches the risotto's texture.",
      },
      {
        name: "Cacio e Pepe",
        desc: "Tonnarelli pasta, Pecorino Romano, cracked black pepper",
        price: "$22",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop",
        preparation:
          "Three ingredients, zero margin for error. Fresh tonnarelli cut through bronze dies for grip. The sauce is just Pecorino and black pepper — emulsified with starchy pasta water and tossed until a silky cream coats every strand. No butter, no cream. Pure technique.",
        ingredients: ["Fresh tonnarelli pasta", "Pecorino Romano DOP", "Tellicherry black peppercorns", "Pasta water"],
        pairing: "Frascati or Verdicchio",
        pairingNote: "Cold Frascati is the Roman move — crisp and mineral, won't compete with the simplicity. Verdicchio has a similar clean hit with a little almond on the finish.",
      },
      {
        name: "Gnocchi alla Sorrentina",
        desc: "Potato gnocchi, San Marzano tomato, mozzarella, fresh basil",
        price: "$23",
        image: "https://images.unsplash.com/photo-1548369937-47519962c11a?w=400&h=400&fit=crop",
        preparation:
          "Yukon Golds baked whole, riced, and gently folded into a dough with minimal handling so they stay cloud-light. Poached, then nestled into San Marzano tomato sauce with torn fior di latte mozzarella and basil, and baked until golden and bubbling. Comfort food that happens to be beautiful.",
        ingredients: ["Yukon Gold potatoes", "'00' flour", "Egg", "San Marzano tomatoes", "Fior di latte mozzarella", "Fresh basil", "Garlic", "Extra virgin olive oil", "Parmigiano-Reggiano"],
        pairing: "Aglianico or Montepulciano d'Abruzzo",
        pairingNote: "Aglianico's smoky depth stands up to the baked tomato and melted cheese. Montepulciano is rounder and more fruit-forward if you want something easier.",
      },
    ],
  },
  {
    name: "Secondi",
    description:
      "The main event. Prime cuts, whole fish, and showstopper plates — this is where dinner gets serious and the table goes quiet for a second.",
    items: [
      {
        name: "Branzino al Forno",
        desc: "Oven-roasted sea bass, lemon, capers, roasted potatoes",
        price: "$36",
        image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=400&fit=crop",
        preparation:
          "Whole Mediterranean sea bass, scored and stuffed with lemon and herbs, roasted at high heat until the skin crackles and the flesh stays flaky. Served over crispy fingerling potatoes with a bright caper and olive oil pan sauce. Clean, elegant, and lighter than everything else on this menu.",
        ingredients: ["Whole Mediterranean sea bass", "Fingerling potatoes", "Capers", "Lemon", "Fresh thyme and rosemary", "Garlic", "Extra virgin olive oil", "Cherry tomatoes", "Castelvetrano olives"],
        pairing: "Gavi di Gavi or Soave Classico",
        pairingNote: "Gavi's citrus and minerality are built for roasted fish. Soave has a gentle almond finish that works really well with the capers and olives.",
      },
      {
        name: "Osso Buco",
        desc: "Braised veal shank, gremolata, saffron risotto",
        price: "$42",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop",
        preparation:
          "Thick-cut veal shanks seared hard, then braised low and slow for four hours until the meat falls off the bone and the marrow is spoonable. Served over saffron risotto Milanese with a bright gremolata of lemon zest, garlic, and parsley. This is a commitment — and it's worth every minute.",
        ingredients: ["Veal shank (bone-in)", "White wine", "Veal broth", "Soffritto (carrot, celery, onion)", "San Marzano tomatoes", "Saffron threads", "Carnaroli rice", "Lemon zest", "Italian parsley", "Garlic"],
        pairing: "Amarone or Barolo",
        pairingNote: "Amarone's rich, dried-fruit character was made for braised meat. A well-aged Barolo is the prestige play — tar, roses, and enough tannin to match the veal.",
      },
      {
        name: "Pollo alla Parmigiana",
        desc: "Breaded chicken, San Marzano tomato, melted mozzarella",
        price: "$28",
        image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400&h=400&fit=crop",
        preparation:
          "Free-range chicken pounded thin, breaded in Parmigiano-spiked breadcrumbs, and pan-fried until deeply golden. Layered with San Marzano sauce and fresh mozzarella, then finished under the broiler until bubbling. It's chicken parm — but the version you'd actually want to post about.",
        ingredients: ["Free-range chicken breast", "Breadcrumbs", "Parmigiano-Reggiano", "Eggs", "'00' flour", "San Marzano tomato sauce", "Fresh mozzarella", "Fresh basil", "Olive oil"],
        pairing: "Nero d'Avola or Dolcetto d'Alba",
        pairingNote: "Nero d'Avola is sun-drenched and fruity — perfect with breaded chicken and tomato. Dolcetto is juicy with low tannin, easy to drink, crowd-pleaser energy.",
      },
      {
        name: "Bistecca Fiorentina",
        desc: "Grilled 32oz T-bone, rosemary, garlic, roasted vegetables",
        price: "$58",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=400&fit=crop",
        preparation:
          "A 32-ounce dry-aged T-bone. Brought to room temperature, seasoned with coarse sea salt, and grilled over hardwood charcoal — three minutes a side, rested for ten. Charred crust, rosy center. Served on a board with roasted seasonal vegetables and lemon. This is the table's centerpiece and everyone knows it.",
        ingredients: ["Dry-aged T-bone steak (32oz)", "Coarse sea salt", "Rosemary", "Garlic", "Extra virgin olive oil", "Lemon", "Seasonal roasted vegetables"],
        pairing: "Brunello di Montalcino or Super Tuscan",
        pairingNote: "Brunello is the definitive steak wine — dark cherry, firm tannin, long finish. A Super Tuscan brings Cabernet structure with Italian soul. Either way, go big.",
      },
    ],
  },
  {
    name: "Dolci",
    description:
      "End it right. House-made desserts that close out the night without being too heavy — just sweet enough to keep the conversation going.",
    items: [
      {
        name: "Tiramisù",
        desc: "Classic mascarpone, espresso-soaked ladyfingers, cocoa",
        price: "$14",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop",
        preparation:
          "Made fresh each morning so the flavors have all day to meld. Ladyfingers dipped — never soaked — in strong espresso with a touch of Marsala. Layered with whipped mascarpone and dusted with Valrhona cocoa right before it hits the table. The classic, done right.",
        ingredients: ["Mascarpone cheese", "Savoiardi ladyfingers", "Espresso", "Marsala wine", "Egg yolks", "Sugar", "Valrhona cocoa powder"],
        pairing: "Vin Santo or Espresso Martini",
        pairingNote: "Vin Santo's honeyed warmth is the traditional call. But an espresso martini doubles down on the coffee and adds a kick — honestly hard to beat after dinner.",
      },
      {
        name: "Panna Cotta",
        desc: "Vanilla bean cream, seasonal berry compote",
        price: "$12",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop",
        preparation:
          "Heavy cream warmed with a whole Madagascar vanilla bean, set with just enough gelatin to hold a perfect trembling shape. Unmolded tableside and topped with whatever berries are in season — strawberry and rhubarb in spring, wild blueberry in summer, blackberry and fig in fall. Light, clean, crushable.",
        ingredients: ["Heavy cream", "Madagascar vanilla bean", "Sugar", "Gelatin", "Seasonal berries", "Lemon zest"],
        pairing: "Moscato d'Asti or Limoncello",
        pairingNote: "Moscato d'Asti — sparkling, peachy, not too sweet — is perfect with the vanilla cream. Frozen limoncello on the side is refreshing and wraps up the night.",
      },
      {
        name: "Cannoli Siciliani",
        desc: "Crispy shells, sweet ricotta, pistachio, chocolate chips",
        price: "$13",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=400&fit=crop",
        preparation:
          "Shells are fried to order from Marsala-spiked dough — they shatter on the first bite. Filled right before serving with sweet ricotta cream and mini chocolate chips, ends pressed into crushed Bronte pistachios. We don't make these ahead of time because a soggy cannoli is a crime.",
        ingredients: ["Fresh ricotta", "Cannoli shell dough", "Marsala wine", "Powdered sugar", "Mini chocolate chips", "Bronte pistachios", "Cinnamon", "Orange zest"],
        pairing: "Passito di Pantelleria or Amaro",
        pairingNote: "Passito is dried apricot and honey — a Sicilian dessert wine for a Sicilian dessert. Amaro is the plot twist — bitter, herbal, and it cleanses everything. Highly recommend.",
      },
      {
        name: "Affogato",
        desc: "Vanilla gelato, double espresso, amaretto",
        price: "$11",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop",
        preparation:
          "Two scoops of house-churned vanilla gelato in a chilled glass. A fresh double espresso poured over at the table. Disaronno amaretto on the side — pour it, sip it, or skip it. Hot meets frozen, sweet meets bitter. Three ingredients, zero complaints.",
        ingredients: ["House-churned vanilla gelato", "Double espresso", "Disaronno amaretto"],
        pairing: "Grappa or Frangelico",
        pairingNote: "Smooth aged grappa extends the coffee ritual. Frangelico adds a hazelnut warmth that wraps around the espresso and gelato — underrated move.",
      },
    ],
  },
];
