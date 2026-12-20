export const address = "4602 Gallatin Pike, Nashville, TN 37216",
  phone = "(615) 830-4453",
  tel = "tel:+16158304453",
  maps =
    "https://www.google.com/maps/dir/?api=1&destination=36.2292914,-86.7247497",
  reviews =
    "https://www.google.com/maps/place/The+Hangout+Cafe/@36.2292914,-86.7247497,17z/data=!3m1!4b1!4m6!3m5!1s0x8864436d2f2b2ca5:0x7d672df37aefbe7a!8m2!3d36.2292914!4d-86.7247497!16s%2Fg%2F11yypjxtm6",
  opens = "06:30",
  closes = "19:30",
  mapEmbed =
    "https://maps.google.com/maps?q=36.2292914,-86.7247497&z=16&output=embed",
  hours = [opens, closes]
    .map((t) => {
      let [h, m] = t.split(":");
      return (+h % 12 || 12) + ":" + m + (+h >= 12 ? " PM" : " AM");
    })
    .join(" – "),
  zone = "America/Chicago",
  rating = "4.7",
  count = 101,
  price = "$1–10 per person";
export const groups = [
    "Coffee",
    "Chai & tea",
    "Specialty",
    "Non-coffee",
    "Bakery",
  ],
  items = [
    [
      "Latte",
      "Cold Brew",
      "Mocha",
      "Espresso",
      "Drip Coffee",
      "Cortado",
      "Americano",
      "Cappuccino",
    ],
    ["Oat Chai", "Matcha", "Tea"],
    ["Rose Cardamom Coffee"],
    ["Mint To Be Refresher", "Chocolate Milk"],
    [
      "Bagels",
      "Scones",
      "Pop Tart",
      "Cocoa Fudge Cookies",
      "Vegan Everything Cookie",
    ],
  ];
export const drinks = [
    items[2][0],
    "Oat Chai",
    "Matcha",
    "Cold Brew",
    "Latte",
    "Espresso",
  ],
  notes = [
    "Floral rose and warm cardamom in a neighborhood favorite.",
    "Spiced tea with a mellow oat finish.",
    "Green tea with a grassy, earthy edge.",
    "Slow-steeped coffee with a smooth finish.",
    "Espresso softened with milk.",
    "A small, concentrated shot of coffee.",
  ];
export const topics = [
    "Visiting",
    "Coffee and food",
    "Kids and families",
    "Dogs and outdoor space",
    "Drive-through",
    "Contact",
  ],
  faq: [number, string, string][] = [
    [0, "Where is The Hangout Cafe located?", address],
    [5, "How can I contact the café?", phone],
    [
      0,
      "What are your opening hours?",
      "Every day, " + hours + " Central. Call to confirm holiday hours.",
    ],
    [
      4,
      "Do you have a drive-through?",
      "Yes, swing by for drive-through service.",
    ],
    [
      4,
      "Do you offer delivery?",
      "Google Maps lists delivery as unavailable. Please call for current options.",
    ],
    [
      3,
      "Is the café dog-friendly?",
      "Dogs are welcome outdoors. Call about current pet policies.",
    ],
    [
      2,
      "Is the café kid-friendly?",
      "Yes, families are welcome and there’s a backyard playground.",
    ],
    [
      3,
      "Do you have outdoor seating?",
      "We have a backyard gathering area. Call for seating availability.",
    ],
    [
      1,
      "What are your most popular drinks?",
      "Guests mention chai and rose cardamom coffee. Google Maps highlights Oat Chai.",
    ],
    [
      1,
      "Do you serve food?",
      "Look for bagels and baked goods. Call for today’s selection.",
    ],
    [
      1,
      "Do you offer dairy-free drinks?",
      "Ask about Oat Chai, milk alternatives and preparation methods.",
    ],
    [
      1,
      "Do you offer gluten-free or allergy-friendly food?",
      "Speak directly with staff about ingredients and cross-contact before ordering.",
    ],
    [0, "Is there Wi-Fi?", "Call to confirm current Wi-Fi availability."],
    [
      0,
      "Can I work from the café?",
      "Please check with staff about seating, Wi-Fi and laptop policies.",
    ],
    [
      0,
      "Is the café LGBTQ+ friendly?",
      "Yes, Google Maps lists the café as LGBTQ+ friendly.",
    ],
    [
      3,
      "Can I host an event in the backyard?",
      "Call to discuss groups, events and booking options.",
    ],
    [5, "How do I get directions?", "Open Google Maps for directions."],
  ];
