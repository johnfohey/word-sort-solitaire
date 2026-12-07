// Copy of levels.json for when the game is opened as a file. Made by tools/build-levels.mjs.
window.WSS_LEVELS = {
 "format": "word-sort-solitaire/levels@1",
 "notes": [
  "columns: each column lists cards from the bottom to the top. The last card is the top card.",
  "deck: cards are drawn in list order (the first card is drawn first).",
  "moves: the move limit = cards in the deck + spare moves (tools/budget.mjs). Correct picks are free. Wrong picks, column moves and draws cost 1 move.",
  "crown card: the first word of each category is its crown card. Only a crown card can start a group.",
  "Every level can be won by drawing every card and never moving a card between columns."
 ],
 "levels": [
  {
   "id": 1,
   "moves": 7,
   "categories": [
    {
     "name": "Farm animals",
     "words": [
      "ox",
      "sheep",
      "pig",
      "hen"
     ]
    },
    {
     "name": "Vegetables",
     "words": [
      "turnip",
      "carrot",
      "onion",
      "leek"
     ]
    },
    {
     "name": "Clothing",
     "words": [
      "coat",
      "vest",
      "apron",
      "hoodie"
     ]
    },
    {
     "name": "Weather",
     "words": [
      "drizzle",
      "mist",
      "hail",
      "storm"
     ]
    }
   ],
   "columns": [
    [
     "onion",
     "drizzle",
     "carrot"
    ],
    [
     "hail",
     "leek"
    ],
    [
     "hoodie",
     "ox",
     "apron",
     "storm"
    ],
    [
     "mist",
     "vest",
     "turnip"
    ]
   ],
   "deck": [
    "coat",
    "sheep",
    "hen",
    "pig"
   ]
  },
  {
   "id": 2,
   "moves": 7,
   "categories": [
    {
     "name": "Shapes",
     "words": [
      "sphere",
      "triangle",
      "circle",
      "cone"
     ]
    },
    {
     "name": "Body parts",
     "words": [
      "elbow",
      "leg",
      "chin",
      "ear"
     ]
    },
    {
     "name": "Vehicles",
     "words": [
      "car",
      "train",
      "truck",
      "bike"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "cabinet",
      "shelf",
      "table",
      "wardrobe"
     ]
    }
   ],
   "columns": [
    [
     "leg",
     "chin"
    ],
    [
     "elbow",
     "cone",
     "shelf"
    ],
    [
     "table",
     "bike",
     "truck"
    ],
    [
     "ear",
     "triangle",
     "cabinet",
     "train"
    ]
   ],
   "deck": [
    "sphere",
    "wardrobe",
    "car",
    "circle"
   ]
  },
  {
   "id": 3,
   "moves": 7,
   "categories": [
    {
     "name": "Fruits",
     "words": [
      "papaya",
      "pear",
      "lime",
      "banana"
     ]
    },
    {
     "name": "Toys",
     "words": [
      "ball",
      "puppet",
      "rattle",
      "doll"
     ]
    },
    {
     "name": "Sports",
     "words": [
      "archery",
      "skiing",
      "judo",
      "soccer"
     ]
    },
    {
     "name": "Zoo animals",
     "words": [
      "elephant",
      "koala",
      "kangaroo",
      "rhino"
     ]
    }
   ],
   "columns": [
    [
     "elephant",
     "archery"
    ],
    [
     "rattle",
     "rhino",
     "lime"
    ],
    [
     "skiing",
     "doll",
     "banana",
     "koala"
    ],
    [
     "soccer",
     "kangaroo",
     "puppet"
    ]
   ],
   "deck": [
    "papaya",
    "pear",
    "judo",
    "ball"
   ]
  },
  {
   "id": 4,
   "moves": 7,
   "categories": [
    {
     "name": "Farm animals",
     "words": [
      "horse",
      "rooster",
      "goose",
      "donkey"
     ]
    },
    {
     "name": "Colors",
     "words": [
      "brown",
      "black",
      "blue",
      "pink"
     ]
    },
    {
     "name": "Weather",
     "words": [
      "snow",
      "frost",
      "thunder",
      "cloud"
     ]
    },
    {
     "name": "Vegetables",
     "words": [
      "spinach",
      "lettuce",
      "broccoli",
      "celery"
     ]
    }
   ],
   "columns": [
    [
     "thunder",
     "broccoli",
     "rooster",
     "goose"
    ],
    [
     "horse",
     "pink"
    ],
    [
     "spinach",
     "black",
     "donkey"
    ],
    [
     "blue",
     "lettuce",
     "frost"
    ]
   ],
   "deck": [
    "celery",
    "cloud",
    "snow",
    "brown"
   ]
  },
  {
   "id": 5,
   "moves": 7,
   "categories": [
    {
     "name": "Desserts",
     "words": [
      "cookie",
      "pudding",
      "sundae",
      "pie"
     ]
    },
    {
     "name": "Instruments",
     "words": [
      "drum",
      "banjo",
      "oboe",
      "tuba"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "stool",
      "couch",
      "dresser",
      "chair"
     ]
    },
    {
     "name": "Jobs",
     "words": [
      "baker",
      "pilot",
      "teacher",
      "farmer"
     ]
    }
   ],
   "columns": [
    [
     "chair",
     "stool"
    ],
    [
     "teacher",
     "drum",
     "baker"
    ],
    [
     "couch",
     "oboe",
     "pie"
    ],
    [
     "sundae",
     "tuba",
     "farmer",
     "banjo"
    ]
   ],
   "deck": [
    "dresser",
    "cookie",
    "pilot",
    "pudding"
   ]
  },
  {
   "id": 6,
   "moves": 7,
   "categories": [
    {
     "name": "Birds",
     "words": [
      "hawk",
      "owl",
      "heron",
      "pigeon"
     ]
    },
    {
     "name": "Units of time",
     "words": [
      "century",
      "hour",
      "second",
      "week"
     ]
    },
    {
     "name": "Drinks",
     "words": [
      "tea",
      "juice",
      "coffee",
      "cider"
     ]
    },
    {
     "name": "Workshop tools",
     "words": [
      "pliers",
      "mallet",
      "crowbar",
      "chisel"
     ]
    }
   ],
   "columns": [
    [
     "cider",
     "chisel",
     "juice"
    ],
    [
     "second",
     "century"
    ],
    [
     "pigeon",
     "mallet",
     "owl"
    ],
    [
     "crowbar",
     "hawk",
     "tea",
     "pliers"
    ]
   ],
   "deck": [
    "coffee",
    "heron",
    "week",
    "hour"
   ]
  },
  {
   "id": 7,
   "moves": 7,
   "categories": [
    {
     "name": "Rooms",
     "words": [
      "hallway",
      "pantry",
      "bedroom",
      "lounge"
     ]
    },
    {
     "name": "Number words",
     "words": [
      "six",
      "twelve",
      "twenty",
      "ten"
     ]
    },
    {
     "name": "Flowers",
     "words": [
      "pansy",
      "daisy",
      "aster",
      "peony"
     ]
    },
    {
     "name": "Breakfast foods",
     "words": [
      "porridge",
      "oatmeal",
      "egg",
      "pancake"
     ]
    }
   ],
   "columns": [
    [
     "peony",
     "porridge",
     "ten"
    ],
    [
     "lounge",
     "twenty",
     "six"
    ],
    [
     "aster",
     "pantry",
     "bedroom",
     "hallway"
    ],
    [
     "daisy",
     "oatmeal"
    ]
   ],
   "deck": [
    "egg",
    "pansy",
    "pancake",
    "twelve"
   ]
  },
  {
   "id": 8,
   "moves": 7,
   "categories": [
    {
     "name": "Sea animals",
     "words": [
      "walrus",
      "squid",
      "shark",
      "whale"
     ]
    },
    {
     "name": "Kitchen tools",
     "words": [
      "tongs",
      "whisk",
      "grater",
      "pan"
     ]
    },
    {
     "name": "Landforms",
     "words": [
      "forest",
      "canyon",
      "cliff",
      "glacier"
     ]
    },
    {
     "name": "Feelings",
     "words": [
      "angry",
      "bored",
      "cheerful",
      "happy"
     ]
    }
   ],
   "columns": [
    [
     "cheerful",
     "shark"
    ],
    [
     "walrus",
     "tongs"
    ],
    [
     "happy",
     "whisk",
     "angry",
     "canyon",
     "forest"
    ],
    [
     "pan",
     "bored",
     "whale"
    ]
   ],
   "deck": [
    "grater",
    "glacier",
    "cliff",
    "squid"
   ]
  },
  {
   "id": 9,
   "moves": 7,
   "categories": [
    {
     "name": "Bathroom items",
     "words": [
      "shampoo",
      "faucet",
      "towel",
      "mirror"
     ]
    },
    {
     "name": "Trees",
     "words": [
      "yew",
      "willow",
      "oak",
      "cedar"
     ]
    },
    {
     "name": "Baby animals",
     "words": [
      "fawn",
      "puppy",
      "joey",
      "tadpole"
     ]
    },
    {
     "name": "Months",
     "words": [
      "july",
      "january",
      "february",
      "november"
     ]
    }
   ],
   "columns": [
    [
     "shampoo",
     "yew"
    ],
    [
     "july",
     "cedar",
     "fawn"
    ],
    [
     "oak",
     "november",
     "february",
     "january"
    ],
    [
     "willow",
     "faucet",
     "joey"
    ]
   ],
   "deck": [
    "tadpole",
    "puppy",
    "mirror",
    "towel"
   ]
  },
  {
   "id": 10,
   "moves": 8,
   "categories": [
    {
     "name": "Reptiles",
     "words": [
      "python",
      "viper",
      "crocodile",
      "iguana",
      "chameleon"
     ]
    },
    {
     "name": "Clothing",
     "words": [
      "glove",
      "dress",
      "shirt",
      "jacket",
      "scarf"
     ]
    },
    {
     "name": "Shapes",
     "words": [
      "oval",
      "cube",
      "octagon",
      "pentagon",
      "cylinder"
     ]
    },
    {
     "name": "Vehicles",
     "words": [
      "tractor",
      "bus",
      "plane",
      "scooter",
      "ship"
     ]
    }
   ],
   "columns": [
    [
     "ship",
     "chameleon",
     "tractor"
    ],
    [
     "iguana",
     "cube"
    ],
    [
     "python",
     "dress"
    ],
    [
     "plane",
     "jacket",
     "cylinder",
     "scooter"
    ],
    [
     "octagon",
     "oval",
     "glove"
    ]
   ],
   "deck": [
    "scarf",
    "viper",
    "pentagon",
    "bus",
    "crocodile",
    "shirt"
   ]
  },
  {
   "id": 11,
   "moves": 8,
   "categories": [
    {
     "name": "Body parts",
     "words": [
      "toe",
      "arm",
      "ankle",
      "knee",
      "wrist"
     ]
    },
    {
     "name": "Sports",
     "words": [
      "golf",
      "rugby",
      "surfing",
      "tennis",
      "boxing"
     ]
    },
    {
     "name": "Toys",
     "words": [
      "marbles",
      "kite",
      "robot",
      "puzzle",
      "teddy"
     ]
    },
    {
     "name": "Sauces",
     "words": [
      "salsa",
      "tahini",
      "gravy",
      "chutney",
      "relish"
     ]
    }
   ],
   "columns": [
    [
     "wrist",
     "boxing",
     "toe"
    ],
    [
     "robot",
     "tahini",
     "marbles"
    ],
    [
     "salsa",
     "knee"
    ],
    [
     "surfing",
     "ankle",
     "gravy",
     "puzzle"
    ],
    [
     "kite",
     "arm"
    ]
   ],
   "deck": [
    "golf",
    "relish",
    "rugby",
    "teddy",
    "tennis",
    "chutney"
   ]
  },
  {
   "id": 12,
   "moves": 8,
   "categories": [
    {
     "name": "Colors",
     "words": [
      "green",
      "purple",
      "red",
      "gray",
      "white"
     ]
    },
    {
     "name": "Fruits",
     "words": [
      "mango",
      "melon",
      "apple",
      "grape",
      "kiwi"
     ]
    },
    {
     "name": "Currencies",
     "words": [
      "yen",
      "dinar",
      "franc",
      "yuan",
      "rupee"
     ]
    },
    {
     "name": "School supplies",
     "words": [
      "eraser",
      "backpack",
      "marker",
      "stapler",
      "binder"
     ]
    }
   ],
   "columns": [
    [
     "backpack",
     "kiwi"
    ],
    [
     "mango",
     "purple",
     "stapler",
     "yen"
    ],
    [
     "gray",
     "eraser"
    ],
    [
     "melon",
     "rupee",
     "red"
    ],
    [
     "apple",
     "binder",
     "marker"
    ]
   ],
   "deck": [
    "franc",
    "dinar",
    "grape",
    "white",
    "yuan",
    "green"
   ]
  },
  {
   "id": 13,
   "moves": 8,
   "categories": [
    {
     "name": "Zoo animals",
     "words": [
      "hippo",
      "camel",
      "panda",
      "gorilla",
      "giraffe"
     ]
    },
    {
     "name": "Instruments",
     "words": [
      "guitar",
      "flute",
      "cello",
      "violin",
      "piano"
     ]
    },
    {
     "name": "US states",
     "words": [
      "idaho",
      "utah",
      "ohio",
      "kansas",
      "oregon"
     ]
    },
    {
     "name": "Vegetables",
     "words": [
      "cabbage",
      "radish",
      "pea",
      "potato",
      "onion"
     ]
    }
   ],
   "columns": [
    [
     "cello",
     "potato",
     "violin"
    ],
    [
     "oregon",
     "kansas",
     "idaho"
    ],
    [
     "ohio",
     "piano"
    ],
    [
     "panda",
     "camel",
     "cabbage"
    ],
    [
     "gorilla",
     "flute",
     "utah"
    ]
   ],
   "deck": [
    "pea",
    "guitar",
    "radish",
    "giraffe",
    "hippo",
    "onion"
   ]
  },
  {
   "id": 14,
   "moves": 8,
   "categories": [
    {
     "name": "Capital cities",
     "words": [
      "vienna",
      "cairo",
      "oslo",
      "tokyo",
      "berlin"
     ]
    },
    {
     "name": "Birds",
     "words": [
      "swan",
      "parrot",
      "eagle",
      "sparrow",
      "finch"
     ]
    },
    {
     "name": "Weather",
     "words": [
      "wind",
      "rain",
      "sleet",
      "fog",
      "frost"
     ]
    },
    {
     "name": "Workshop tools",
     "words": [
      "drill",
      "sander",
      "wrench",
      "saw",
      "clamp"
     ]
    }
   ],
   "columns": [
    [
     "wrench",
     "sparrow",
     "sander",
     "vienna"
    ],
    [
     "tokyo",
     "wind"
    ],
    [
     "oslo",
     "eagle",
     "drill"
    ],
    [
     "finch",
     "fog",
     "sleet"
    ],
    [
     "swan",
     "frost"
    ]
   ],
   "deck": [
    "clamp",
    "rain",
    "saw",
    "berlin",
    "parrot",
    "cairo"
   ]
  },
  {
   "id": 15,
   "moves": 8,
   "categories": [
    {
     "name": "Jobs",
     "words": [
      "chef",
      "lawyer",
      "doctor",
      "nurse",
      "plumber"
     ]
    },
    {
     "name": "Fabrics",
     "words": [
      "velvet",
      "tweed",
      "suede",
      "linen",
      "denim"
     ]
    },
    {
     "name": "Number words",
     "words": [
      "four",
      "ninety",
      "three",
      "eleven",
      "five"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "sofa",
      "bed",
      "bench",
      "desk",
      "cabinet"
     ]
    }
   ],
   "columns": [
    [
     "ninety",
     "nurse"
    ],
    [
     "suede",
     "doctor"
    ],
    [
     "cabinet",
     "bench",
     "three"
    ],
    [
     "denim",
     "four",
     "chef"
    ],
    [
     "sofa",
     "linen",
     "eleven",
     "five"
    ]
   ],
   "deck": [
    "plumber",
    "tweed",
    "velvet",
    "bed",
    "desk",
    "lawyer"
   ]
  },
  {
   "id": 16,
   "moves": 8,
   "categories": [
    {
     "name": "Flowers",
     "words": [
      "lotus",
      "daffodil",
      "iris",
      "tulip",
      "lily"
     ]
    },
    {
     "name": "Farm animals",
     "words": [
      "goat",
      "calf",
      "duck",
      "cow",
      "ox"
     ]
    },
    {
     "name": "Desserts",
     "words": [
      "trifle",
      "fudge",
      "mousse",
      "tart",
      "brownie"
     ]
    },
    {
     "name": "Countries",
     "words": [
      "japan",
      "india",
      "canada",
      "france",
      "brazil"
     ]
    }
   ],
   "columns": [
    [
     "iris",
     "goat"
    ],
    [
     "cow",
     "brazil",
     "trifle"
    ],
    [
     "tulip",
     "fudge",
     "daffodil"
    ],
    [
     "japan",
     "mousse"
    ],
    [
     "india",
     "canada",
     "duck",
     "ox"
    ]
   ],
   "deck": [
    "calf",
    "france",
    "lily",
    "lotus",
    "tart",
    "brownie"
   ]
  },
  {
   "id": 17,
   "moves": 8,
   "categories": [
    {
     "name": "Computer parts",
     "words": [
      "monitor",
      "printer",
      "laptop",
      "router",
      "mouse"
     ]
    },
    {
     "name": "Kitchen tools",
     "words": [
      "skillet",
      "kettle",
      "peeler",
      "colander",
      "ladle"
     ]
    },
    {
     "name": "Landforms",
     "words": [
      "island",
      "river",
      "valley",
      "swamp",
      "beach"
     ]
    },
    {
     "name": "Drinks",
     "words": [
      "milkshake",
      "cocoa",
      "milk",
      "lemonade",
      "soda"
     ]
    }
   ],
   "columns": [
    [
     "island",
     "lemonade",
     "router"
    ],
    [
     "river",
     "peeler"
    ],
    [
     "soda",
     "printer",
     "laptop",
     "skillet"
    ],
    [
     "colander",
     "milkshake",
     "mouse"
    ],
    [
     "valley",
     "monitor"
    ]
   ],
   "deck": [
    "ladle",
    "cocoa",
    "beach",
    "kettle",
    "swamp",
    "milk"
   ]
  },
  {
   "id": 18,
   "moves": 8,
   "categories": [
    {
     "name": "At the beach",
     "words": [
      "bucket",
      "tide",
      "surfboard",
      "shell",
      "sunscreen"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "fly",
      "beetle",
      "mosquito",
      "flea",
      "ant"
     ]
    },
    {
     "name": "Units of time",
     "words": [
      "minute",
      "decade",
      "day",
      "month",
      "year"
     ]
    },
    {
     "name": "Breakfast foods",
     "words": [
      "yogurt",
      "bagel",
      "granola",
      "waffle",
      "bacon"
     ]
    }
   ],
   "columns": [
    [
     "sunscreen",
     "bacon",
     "minute"
    ],
    [
     "tide",
     "yogurt"
    ],
    [
     "year",
     "surfboard",
     "fly"
    ],
    [
     "decade",
     "bagel",
     "beetle",
     "waffle"
    ],
    [
     "shell",
     "day"
    ]
   ],
   "deck": [
    "month",
    "mosquito",
    "ant",
    "granola",
    "bucket",
    "flea"
   ]
  },
  {
   "id": 19,
   "moves": 8,
   "categories": [
    {
     "name": "Trees",
     "words": [
      "elm",
      "maple",
      "spruce",
      "birch",
      "pine"
     ]
    },
    {
     "name": "Star signs",
     "words": [
      "gemini",
      "taurus",
      "virgo",
      "pisces",
      "libra"
     ]
    },
    {
     "name": "Sea animals",
     "words": [
      "lobster",
      "starfish",
      "crab",
      "shrimp",
      "seal"
     ]
    },
    {
     "name": "Clothing",
     "words": [
      "sock",
      "sweater",
      "skirt",
      "hoodie",
      "apron"
     ]
    }
   ],
   "columns": [
    [
     "spruce",
     "sweater"
    ],
    [
     "taurus",
     "libra",
     "pine"
    ],
    [
     "maple",
     "sock",
     "virgo"
    ],
    [
     "birch",
     "elm",
     "crab",
     "pisces"
    ],
    [
     "lobster",
     "skirt"
    ]
   ],
   "deck": [
    "hoodie",
    "starfish",
    "gemini",
    "shrimp",
    "seal",
    "apron"
   ]
  },
  {
   "id": 20,
   "moves": 8,
   "categories": [
    {
     "name": "Herbs and spices",
     "words": [
      "dill",
      "oregano",
      "nutmeg",
      "parsley",
      "sage",
      "cumin"
     ]
    },
    {
     "name": "Nuts",
     "words": [
      "peanut",
      "acorn",
      "pistachio",
      "pecan",
      "hazelnut",
      "cashew"
     ]
    },
    {
     "name": "Grains",
     "words": [
      "wheat",
      "bulgur",
      "oats",
      "couscous",
      "millet",
      "quinoa"
     ]
    },
    {
     "name": "Breads",
     "words": [
      "sourdough",
      "naan",
      "focaccia",
      "brioche",
      "pita",
      "baguette"
     ]
    }
   ],
   "columns": [
    [
     "oats",
     "focaccia"
    ],
    [
     "parsley",
     "brioche",
     "nutmeg"
    ],
    [
     "millet",
     "acorn",
     "cumin",
     "naan"
    ],
    [
     "quinoa",
     "pecan",
     "hazelnut"
    ],
    [
     "oregano",
     "dill",
     "baguette",
     "cashew",
     "bulgur"
    ]
   ],
   "deck": [
    "pistachio",
    "wheat",
    "peanut",
    "couscous",
    "sage",
    "pita",
    "sourdough"
   ]
  },
  {
   "id": 21,
   "moves": 8,
   "categories": [
    {
     "name": "Insects",
     "words": [
      "cricket",
      "wasp",
      "moth",
      "gnat",
      "ladybug",
      "bee"
     ]
    },
    {
     "name": "Birds",
     "words": [
      "wren",
      "crow",
      "robin",
      "heron",
      "pigeon",
      "swan"
     ]
    },
    {
     "name": "Rodents",
     "words": [
      "capybara",
      "rat",
      "beaver",
      "mouse",
      "porcupine",
      "hamster"
     ]
    },
    {
     "name": "Reptiles",
     "words": [
      "alligator",
      "gecko",
      "turtle",
      "lizard",
      "cobra",
      "tortoise"
     ]
    }
   ],
   "columns": [
    [
     "bee",
     "wren",
     "beaver"
    ],
    [
     "swan",
     "rat",
     "moth"
    ],
    [
     "gecko",
     "alligator",
     "cricket"
    ],
    [
     "pigeon",
     "tortoise",
     "robin",
     "porcupine"
    ],
    [
     "crow",
     "hamster",
     "wasp",
     "cobra"
    ]
   ],
   "deck": [
    "capybara",
    "ladybug",
    "lizard",
    "gnat",
    "heron",
    "turtle",
    "mouse"
   ]
  },
  {
   "id": 22,
   "moves": 8,
   "categories": [
    {
     "name": "Furniture",
     "words": [
      "bench",
      "couch",
      "chair",
      "stool",
      "table",
      "sofa"
     ]
    },
    {
     "name": "Rooms",
     "words": [
      "garage",
      "attic",
      "kitchen",
      "cellar",
      "bathroom",
      "porch"
     ]
    },
    {
     "name": "Bathroom items",
     "words": [
      "soap",
      "toilet",
      "comb",
      "razor",
      "bathtub",
      "sponge"
     ]
    },
    {
     "name": "Appliances",
     "words": [
      "microwave",
      "mixer",
      "oven",
      "toaster",
      "fridge",
      "juicer"
     ]
    }
   ],
   "columns": [
    [
     "chair",
     "couch",
     "microwave",
     "bathtub"
    ],
    [
     "porch",
     "fridge",
     "oven",
     "toaster"
    ],
    [
     "attic",
     "mixer"
    ],
    [
     "toilet",
     "razor",
     "sponge",
     "kitchen"
    ],
    [
     "cellar",
     "bathroom",
     "sofa"
    ]
   ],
   "deck": [
    "bench",
    "juicer",
    "stool",
    "comb",
    "garage",
    "table",
    "soap"
   ]
  },
  {
   "id": 23,
   "moves": 8,
   "categories": [
    {
     "name": "In the night sky",
     "words": [
      "moon",
      "nebula",
      "star",
      "meteor",
      "planet",
      "galaxy"
     ]
    },
    {
     "name": "Flowers",
     "words": [
      "rose",
      "poppy",
      "orchid",
      "aster",
      "daffodil",
      "daisy"
     ]
    },
    {
     "name": "Landforms",
     "words": [
      "lake",
      "mountain",
      "desert",
      "swamp",
      "glacier",
      "island"
     ]
    },
    {
     "name": "Weather",
     "words": [
      "snow",
      "drizzle",
      "thunder",
      "wind",
      "rain",
      "storm"
     ]
    }
   ],
   "columns": [
    [
     "drizzle",
     "aster",
     "orchid"
    ],
    [
     "poppy",
     "nebula",
     "daffodil",
     "star"
    ],
    [
     "daisy",
     "storm",
     "thunder",
     "island"
    ],
    [
     "swamp",
     "desert",
     "rose"
    ],
    [
     "galaxy",
     "lake",
     "moon"
    ]
   ],
   "deck": [
    "rain",
    "planet",
    "meteor",
    "wind",
    "snow",
    "mountain",
    "glacier"
   ]
  },
  {
   "id": 24,
   "moves": 8,
   "categories": [
    {
     "name": "Primates",
     "words": [
      "baboon",
      "orangutan",
      "marmoset",
      "mandrill",
      "gibbon",
      "gorilla"
     ]
    },
    {
     "name": "Dog breeds",
     "words": [
      "bulldog",
      "corgi",
      "poodle",
      "collie",
      "greyhound",
      "husky"
     ]
    },
    {
     "name": "Wild cats",
     "words": [
      "cheetah",
      "ocelot",
      "lynx",
      "leopard",
      "jaguar",
      "bobcat"
     ]
    },
    {
     "name": "Baby animals",
     "words": [
      "foal",
      "lamb",
      "piglet",
      "duckling",
      "cub",
      "chick"
     ]
    }
   ],
   "columns": [
    [
     "cheetah",
     "gibbon",
     "gorilla"
    ],
    [
     "jaguar",
     "bobcat",
     "lamb",
     "mandrill",
     "ocelot"
    ],
    [
     "marmoset",
     "foal",
     "baboon"
    ],
    [
     "lynx",
     "greyhound",
     "orangutan",
     "bulldog"
    ],
    [
     "poodle",
     "collie"
    ]
   ],
   "deck": [
    "cub",
    "husky",
    "leopard",
    "duckling",
    "corgi",
    "piglet",
    "chick"
   ]
  },
  {
   "id": 25,
   "moves": 8,
   "categories": [
    {
     "name": "Fabrics",
     "words": [
      "silk",
      "wool",
      "cotton",
      "nylon",
      "satin",
      "fleece"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "thread",
      "thimble",
      "needle",
      "bobbin",
      "spool",
      "stitch"
     ]
    },
    {
     "name": "Hats",
     "words": [
      "sombrero",
      "bonnet",
      "helmet",
      "turban",
      "beret",
      "beanie"
     ]
    },
    {
     "name": "Footwear",
     "words": [
      "slipper",
      "loafer",
      "sneaker",
      "clog",
      "wellies",
      "moccasin"
     ]
    }
   ],
   "columns": [
    [
     "fleece",
     "cotton",
     "bobbin"
    ],
    [
     "helmet",
     "loafer",
     "wellies",
     "needle"
    ],
    [
     "thread",
     "beret",
     "slipper"
    ],
    [
     "satin",
     "silk",
     "stitch"
    ],
    [
     "bonnet",
     "wool",
     "nylon",
     "thimble"
    ]
   ],
   "deck": [
    "moccasin",
    "spool",
    "sombrero",
    "clog",
    "turban",
    "sneaker",
    "beanie"
   ]
  },
  {
   "id": 26,
   "moves": 8,
   "categories": [
    {
     "name": "Vegetables",
     "words": [
      "broccoli",
      "leek",
      "celery",
      "turnip",
      "spinach",
      "cabbage"
     ]
    },
    {
     "name": "Herbs and spices",
     "words": [
      "mint",
      "paprika",
      "thyme",
      "basil",
      "cinnamon",
      "cumin"
     ]
    },
    {
     "name": "Breads",
     "words": [
      "rye",
      "tortilla",
      "ciabatta",
      "baguette",
      "naan",
      "focaccia"
     ]
    },
    {
     "name": "Fruits",
     "words": [
      "cherry",
      "peach",
      "lemon",
      "plum",
      "papaya",
      "mango"
     ]
    }
   ],
   "columns": [
    [
     "celery",
     "mango",
     "leek"
    ],
    [
     "thyme",
     "focaccia",
     "cinnamon"
    ],
    [
     "spinach",
     "broccoli",
     "plum",
     "paprika",
     "naan"
    ],
    [
     "ciabatta",
     "baguette"
    ],
    [
     "lemon",
     "basil",
     "cabbage",
     "tortilla"
    ]
   ],
   "deck": [
    "papaya",
    "cumin",
    "cherry",
    "turnip",
    "rye",
    "mint",
    "peach"
   ]
  },
  {
   "id": 27,
   "moves": 8,
   "categories": [
    {
     "name": "Birds",
     "words": [
      "crow",
      "sparrow",
      "owl",
      "hawk",
      "parrot",
      "finch"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "termite",
      "cricket",
      "moth",
      "fly",
      "ant",
      "mosquito"
     ]
    },
    {
     "name": "Sea animals",
     "words": [
      "dolphin",
      "eel",
      "octopus",
      "crab",
      "squid",
      "shrimp"
     ]
    },
    {
     "name": "Rodents",
     "words": [
      "lemming",
      "marmot",
      "gerbil",
      "squirrel",
      "vole",
      "chipmunk"
     ]
    }
   ],
   "columns": [
    [
     "ant",
     "moth",
     "squid"
    ],
    [
     "termite",
     "vole",
     "crab"
    ],
    [
     "owl",
     "squirrel",
     "fly",
     "shrimp",
     "mosquito"
    ],
    [
     "chipmunk",
     "finch",
     "eel"
    ],
    [
     "parrot",
     "lemming",
     "sparrow"
    ]
   ],
   "deck": [
    "dolphin",
    "marmot",
    "crow",
    "hawk",
    "gerbil",
    "cricket",
    "octopus"
   ]
  },
  {
   "id": 28,
   "moves": 8,
   "categories": [
    {
     "name": "Rooms",
     "words": [
      "porch",
      "kitchen",
      "bedroom",
      "garage",
      "hallway",
      "lounge"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "wardrobe",
      "desk",
      "dresser",
      "bed",
      "shelf",
      "cabinet"
     ]
    },
    {
     "name": "Bathroom items",
     "words": [
      "shampoo",
      "soap",
      "bathtub",
      "toilet",
      "faucet",
      "comb"
     ]
    },
    {
     "name": "Kitchen tools",
     "words": [
      "pot",
      "spatula",
      "sieve",
      "whisk",
      "ladle",
      "peeler"
     ]
    }
   ],
   "columns": [
    [
     "desk",
     "hallway",
     "dresser",
     "comb"
    ],
    [
     "lounge",
     "garage",
     "pot",
     "bed"
    ],
    [
     "faucet",
     "sieve",
     "porch"
    ],
    [
     "bedroom",
     "spatula",
     "shelf"
    ],
    [
     "cabinet",
     "bathtub",
     "whisk"
    ]
   ],
   "deck": [
    "toilet",
    "kitchen",
    "ladle",
    "peeler",
    "shampoo",
    "soap",
    "wardrobe"
   ]
  },
  {
   "id": 29,
   "moves": 8,
   "categories": [
    {
     "name": "Landforms",
     "words": [
      "river",
      "mountain",
      "canyon",
      "valley",
      "forest",
      "beach"
     ]
    },
    {
     "name": "In the night sky",
     "words": [
      "comet",
      "aurora",
      "nebula",
      "galaxy",
      "planet",
      "star"
     ]
    },
    {
     "name": "Trees",
     "words": [
      "fir",
      "beech",
      "poplar",
      "yew",
      "oak",
      "willow"
     ]
    },
    {
     "name": "Flowers",
     "words": [
      "tulip",
      "pansy",
      "peony",
      "rose",
      "orchid",
      "poppy"
     ]
    }
   ],
   "columns": [
    [
     "tulip",
     "planet"
    ],
    [
     "river",
     "peony",
     "comet"
    ],
    [
     "mountain",
     "valley",
     "nebula",
     "oak"
    ],
    [
     "willow",
     "forest",
     "star",
     "poppy"
    ],
    [
     "pansy",
     "galaxy",
     "rose",
     "aurora"
    ]
   ],
   "deck": [
    "yew",
    "poplar",
    "orchid",
    "beach",
    "beech",
    "fir",
    "canyon"
   ]
  },
  {
   "id": 30,
   "moves": 10,
   "categories": [
    {
     "name": "Primates",
     "words": [
      "bonobo",
      "lemur",
      "chimp",
      "orangutan",
      "mandrill",
      "gorilla",
      "baboon",
      "marmoset"
     ]
    },
    {
     "name": "Dog breeds",
     "words": [
      "dalmatian",
      "labrador",
      "pug",
      "dachshund",
      "terrier",
      "beagle",
      "husky",
      "greyhound"
     ]
    },
    {
     "name": "Farm animals",
     "words": [
      "pig",
      "donkey",
      "goat",
      "sheep",
      "rooster",
      "cow",
      "goose",
      "horse"
     ]
    },
    {
     "name": "Wild cats",
     "words": [
      "cougar",
      "lion",
      "panther",
      "tiger",
      "lynx",
      "jaguar",
      "cheetah",
      "leopard"
     ]
    }
   ],
   "columns": [
    [
     "leopard",
     "donkey",
     "tiger",
     "cow",
     "dachshund"
    ],
    [
     "greyhound",
     "rooster",
     "pug",
     "goat",
     "cheetah"
    ],
    [
     "lynx",
     "terrier",
     "marmoset"
    ],
    [
     "lemur",
     "lion",
     "sheep"
    ],
    [
     "jaguar",
     "orangutan",
     "horse"
    ],
    [
     "goose",
     "pig",
     "bonobo",
     "cougar"
    ]
   ],
   "deck": [
    "labrador",
    "dalmatian",
    "mandrill",
    "gorilla",
    "husky",
    "chimp",
    "baboon",
    "panther",
    "beagle"
   ]
  },
  {
   "id": 31,
   "moves": 10,
   "categories": [
    {
     "name": "Fabrics",
     "words": [
      "nylon",
      "denim",
      "fleece",
      "velvet",
      "wool",
      "cotton",
      "linen",
      "tweed"
     ]
    },
    {
     "name": "Footwear",
     "words": [
      "stiletto",
      "sandal",
      "sneaker",
      "loafer",
      "clog",
      "slipper",
      "wellies",
      "moccasin"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "zipper",
      "button",
      "seam",
      "bobbin",
      "needle",
      "thread",
      "thimble",
      "stitch"
     ]
    },
    {
     "name": "Hats",
     "words": [
      "visor",
      "bowler",
      "fedora",
      "stetson",
      "beret",
      "helmet",
      "bonnet",
      "beanie"
     ]
    }
   ],
   "columns": [
    [
     "bonnet",
     "stiletto",
     "velvet",
     "fleece"
    ],
    [
     "wellies",
     "wool"
    ],
    [
     "button",
     "tweed",
     "thimble",
     "nylon",
     "stetson"
    ],
    [
     "helmet",
     "seam",
     "zipper"
    ],
    [
     "loafer",
     "denim",
     "thread",
     "sandal"
    ],
    [
     "needle",
     "beanie",
     "bowler",
     "stitch",
     "slipper"
    ]
   ],
   "deck": [
    "clog",
    "linen",
    "sneaker",
    "moccasin",
    "visor",
    "beret",
    "cotton",
    "fedora",
    "bobbin"
   ]
  },
  {
   "id": 32,
   "moves": 10,
   "categories": [
    {
     "name": "Nuts",
     "words": [
      "almond",
      "walnut",
      "chestnut",
      "macadamia",
      "peanut",
      "hazelnut",
      "pistachio",
      "cashew"
     ]
    },
    {
     "name": "Fruits",
     "words": [
      "pear",
      "lemon",
      "peach",
      "melon",
      "kiwi",
      "plum",
      "grape",
      "lime"
     ]
    },
    {
     "name": "Herbs and spices",
     "words": [
      "ginger",
      "parsley",
      "oregano",
      "nutmeg",
      "dill",
      "mint",
      "basil",
      "cinnamon"
     ]
    },
    {
     "name": "Grains",
     "words": [
      "spelt",
      "sorghum",
      "rice",
      "barley",
      "quinoa",
      "millet",
      "couscous",
      "oats"
     ]
    }
   ],
   "columns": [
    [
     "cinnamon",
     "couscous",
     "millet",
     "rice",
     "quinoa"
    ],
    [
     "grape",
     "macadamia"
    ],
    [
     "barley",
     "sorghum",
     "basil",
     "pear"
    ],
    [
     "oregano",
     "parsley",
     "chestnut",
     "peach"
    ],
    [
     "dill",
     "cashew",
     "hazelnut",
     "nutmeg"
    ],
    [
     "mint",
     "peanut",
     "walnut",
     "lime"
    ]
   ],
   "deck": [
    "spelt",
    "almond",
    "ginger",
    "pistachio",
    "oats",
    "melon",
    "kiwi",
    "plum",
    "lemon"
   ]
  },
  {
   "id": 33,
   "moves": 10,
   "categories": [
    {
     "name": "Sea animals",
     "words": [
      "eel",
      "dolphin",
      "whale",
      "shark",
      "lobster",
      "starfish",
      "octopus",
      "seal"
     ]
    },
    {
     "name": "Birds",
     "words": [
      "wren",
      "robin",
      "eagle",
      "pigeon",
      "parrot",
      "finch",
      "sparrow",
      "heron"
     ]
    },
    {
     "name": "Reptiles",
     "words": [
      "cobra",
      "viper",
      "python",
      "alligator",
      "tortoise",
      "iguana",
      "crocodile",
      "lizard"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "flea",
      "bee",
      "termite",
      "beetle",
      "wasp",
      "gnat",
      "ladybug",
      "mosquito"
     ]
    }
   ],
   "columns": [
    [
     "wasp",
     "octopus",
     "flea",
     "crocodile"
    ],
    [
     "sparrow",
     "robin",
     "lobster"
    ],
    [
     "termite",
     "starfish",
     "cobra"
    ],
    [
     "shark",
     "mosquito",
     "iguana",
     "dolphin",
     "eagle"
    ],
    [
     "beetle",
     "alligator",
     "viper",
     "whale"
    ],
    [
     "lizard",
     "heron",
     "python",
     "parrot"
    ]
   ],
   "deck": [
    "wren",
    "tortoise",
    "gnat",
    "pigeon",
    "bee",
    "finch",
    "seal",
    "ladybug",
    "eel"
   ]
  },
  {
   "id": 34,
   "moves": 10,
   "categories": [
    {
     "name": "Appliances",
     "words": [
      "blender",
      "freezer",
      "mixer",
      "juicer",
      "toaster",
      "oven",
      "fridge",
      "microwave"
     ]
    },
    {
     "name": "Bathroom items",
     "words": [
      "razor",
      "towel",
      "sponge",
      "bathtub",
      "comb",
      "soap",
      "toilet",
      "shampoo"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "table",
      "sofa",
      "dresser",
      "desk",
      "wardrobe",
      "couch",
      "stool",
      "chair"
     ]
    },
    {
     "name": "Rooms",
     "words": [
      "cellar",
      "attic",
      "bathroom",
      "pantry",
      "porch",
      "garage",
      "hallway",
      "lounge"
     ]
    }
   ],
   "columns": [
    [
     "razor",
     "attic",
     "dresser",
     "cellar"
    ],
    [
     "fridge",
     "porch",
     "toilet",
     "oven"
    ],
    [
     "soap",
     "table",
     "toaster",
     "garage",
     "mixer"
    ],
    [
     "chair",
     "microwave",
     "shampoo"
    ],
    [
     "bathroom",
     "sofa",
     "comb",
     "sponge"
    ],
    [
     "pantry",
     "freezer",
     "juicer"
    ]
   ],
   "deck": [
    "blender",
    "stool",
    "hallway",
    "desk",
    "lounge",
    "bathtub",
    "towel",
    "wardrobe",
    "couch"
   ]
  },
  {
   "id": 35,
   "moves": 10,
   "categories": [
    {
     "name": "In the night sky",
     "words": [
      "moon",
      "comet",
      "aurora",
      "meteor",
      "nebula",
      "galaxy",
      "planet",
      "star"
     ]
    },
    {
     "name": "Weather",
     "words": [
      "sleet",
      "mist",
      "fog",
      "hail",
      "wind",
      "storm",
      "frost",
      "drizzle"
     ]
    },
    {
     "name": "Trees",
     "words": [
      "poplar",
      "fir",
      "cedar",
      "maple",
      "spruce",
      "beech",
      "elm",
      "pine"
     ]
    },
    {
     "name": "Landforms",
     "words": [
      "lake",
      "cliff",
      "desert",
      "beach",
      "canyon",
      "swamp",
      "forest",
      "river"
     ]
    }
   ],
   "columns": [
    [
     "fog",
     "aurora",
     "poplar",
     "meteor"
    ],
    [
     "mist",
     "maple",
     "swamp",
     "beach"
    ],
    [
     "elm",
     "drizzle",
     "comet"
    ],
    [
     "wind",
     "river",
     "sleet"
    ],
    [
     "fir",
     "planet",
     "storm",
     "frost"
    ],
    [
     "star",
     "nebula",
     "pine",
     "cliff",
     "canyon"
    ]
   ],
   "deck": [
    "cedar",
    "lake",
    "desert",
    "galaxy",
    "forest",
    "spruce",
    "hail",
    "moon",
    "beech"
   ]
  },
  {
   "id": 36,
   "moves": 10,
   "categories": [
    {
     "name": "Rodents",
     "words": [
      "mouse",
      "vole",
      "marmot",
      "rat",
      "squirrel",
      "gerbil",
      "capybara",
      "lemming"
     ]
    },
    {
     "name": "Dog breeds",
     "words": [
      "collie",
      "beagle",
      "pug",
      "bulldog",
      "dalmatian",
      "terrier",
      "dachshund",
      "poodle"
     ]
    },
    {
     "name": "Primates",
     "words": [
      "chimp",
      "bonobo",
      "gibbon",
      "lemur",
      "gorilla",
      "baboon",
      "orangutan",
      "marmoset"
     ]
    },
    {
     "name": "Baby animals",
     "words": [
      "kitten",
      "fawn",
      "chick",
      "puppy",
      "cub",
      "lamb",
      "duckling",
      "foal"
     ]
    }
   ],
   "columns": [
    [
     "lemming",
     "poodle"
    ],
    [
     "terrier",
     "bulldog",
     "kitten",
     "gorilla"
    ],
    [
     "bonobo",
     "lemur",
     "marmoset",
     "dalmatian",
     "chick"
    ],
    [
     "marmot",
     "puppy",
     "foal",
     "baboon"
    ],
    [
     "vole",
     "lamb",
     "capybara",
     "cub",
     "squirrel"
    ],
    [
     "fawn",
     "mouse",
     "duckling"
    ]
   ],
   "deck": [
    "collie",
    "gerbil",
    "dachshund",
    "rat",
    "gibbon",
    "beagle",
    "orangutan",
    "pug",
    "chimp"
   ]
  },
  {
   "id": 37,
   "moves": 10,
   "categories": [
    {
     "name": "Fabrics",
     "words": [
      "silk",
      "suede",
      "satin",
      "velvet",
      "fleece",
      "cotton",
      "tweed",
      "denim"
     ]
    },
    {
     "name": "Footwear",
     "words": [
      "sandal",
      "stiletto",
      "loafer",
      "moccasin",
      "sneaker",
      "wellies",
      "clog",
      "slipper"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "spool",
      "zipper",
      "button",
      "seam",
      "thread",
      "thimble",
      "needle",
      "stitch"
     ]
    },
    {
     "name": "Hats",
     "words": [
      "visor",
      "fedora",
      "sombrero",
      "stetson",
      "bowler",
      "turban",
      "beanie",
      "bonnet"
     ]
    }
   ],
   "columns": [
    [
     "velvet",
     "satin",
     "denim",
     "thimble"
    ],
    [
     "button",
     "sneaker",
     "cotton"
    ],
    [
     "fedora",
     "wellies",
     "beanie"
    ],
    [
     "silk",
     "thread",
     "clog",
     "stiletto"
    ],
    [
     "slipper",
     "seam",
     "needle",
     "visor"
    ],
    [
     "stitch",
     "tweed",
     "moccasin",
     "stetson",
     "turban"
    ]
   ],
   "deck": [
    "suede",
    "bowler",
    "loafer",
    "bonnet",
    "spool",
    "fleece",
    "sandal",
    "zipper",
    "sombrero"
   ]
  },
  {
   "id": 38,
   "moves": 10,
   "categories": [
    {
     "name": "Grains",
     "words": [
      "barley",
      "rice",
      "sorghum",
      "spelt",
      "wheat",
      "bulgur",
      "couscous",
      "millet"
     ]
    },
    {
     "name": "Breads",
     "words": [
      "ciabatta",
      "pita",
      "tortilla",
      "brioche",
      "sourdough",
      "focaccia",
      "baguette",
      "naan"
     ]
    },
    {
     "name": "Vegetables",
     "words": [
      "potato",
      "carrot",
      "radish",
      "lettuce",
      "pea",
      "onion",
      "leek",
      "celery"
     ]
    },
    {
     "name": "Fruits",
     "words": [
      "cherry",
      "apple",
      "banana",
      "plum",
      "lime",
      "lemon",
      "pear",
      "kiwi"
     ]
    }
   ],
   "columns": [
    [
     "baguette",
     "kiwi",
     "cherry",
     "lettuce",
     "couscous"
    ],
    [
     "barley",
     "potato"
    ],
    [
     "pea",
     "sourdough",
     "pita"
    ],
    [
     "tortilla",
     "plum",
     "sorghum",
     "celery"
    ],
    [
     "wheat",
     "pear",
     "focaccia",
     "leek",
     "banana"
    ],
    [
     "bulgur",
     "brioche",
     "ciabatta",
     "radish"
    ]
   ],
   "deck": [
    "rice",
    "millet",
    "lime",
    "onion",
    "naan",
    "carrot",
    "spelt",
    "lemon",
    "apple"
   ]
  },
  {
   "id": 39,
   "moves": 10,
   "categories": [
    {
     "name": "Birds",
     "words": [
      "owl",
      "eagle",
      "hawk",
      "crow",
      "robin",
      "swan",
      "wren",
      "finch"
     ]
    },
    {
     "name": "Reptiles",
     "words": [
      "gecko",
      "turtle",
      "chameleon",
      "alligator",
      "crocodile",
      "lizard",
      "tortoise",
      "iguana"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "gnat",
      "bee",
      "moth",
      "wasp",
      "ant",
      "fly",
      "termite",
      "flea"
     ]
    },
    {
     "name": "Sea animals",
     "words": [
      "walrus",
      "starfish",
      "eel",
      "shrimp",
      "crab",
      "shark",
      "seal",
      "squid"
     ]
    }
   ],
   "columns": [
    [
     "finch",
     "seal",
     "gecko",
     "gnat"
    ],
    [
     "crocodile",
     "turtle",
     "alligator",
     "wasp",
     "hawk"
    ],
    [
     "chameleon",
     "ant",
     "crab"
    ],
    [
     "swan",
     "shrimp",
     "eel",
     "wren"
    ],
    [
     "termite",
     "lizard",
     "tortoise",
     "shark"
    ],
    [
     "moth",
     "squid",
     "walrus"
    ]
   ],
   "deck": [
    "owl",
    "robin",
    "iguana",
    "flea",
    "bee",
    "eagle",
    "fly",
    "crow",
    "starfish"
   ]
  },
  {
   "id": 40,
   "moves": 10,
   "categories": [
    {
     "name": "Rooms",
     "words": [
      "attic",
      "kitchen",
      "bathroom",
      "pantry",
      "bedroom",
      "cellar",
      "lounge",
      "hallway"
     ]
    },
    {
     "name": "Kitchen tools",
     "words": [
      "pot",
      "grater",
      "kettle",
      "sieve",
      "spatula",
      "tongs",
      "skillet",
      "colander"
     ]
    },
    {
     "name": "Bathroom items",
     "words": [
      "faucet",
      "towel",
      "sponge",
      "razor",
      "soap",
      "comb",
      "toilet",
      "bathtub"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "bed",
      "bench",
      "shelf",
      "desk",
      "couch",
      "wardrobe",
      "table",
      "sofa"
     ]
    }
   ],
   "columns": [
    [
     "shelf",
     "spatula",
     "table",
     "colander"
    ],
    [
     "kitchen",
     "toilet",
     "couch",
     "bathtub",
     "attic"
    ],
    [
     "soap",
     "sieve",
     "faucet",
     "bedroom"
    ],
    [
     "bench",
     "grater",
     "hallway"
    ],
    [
     "skillet",
     "towel",
     "kettle"
    ],
    [
     "desk",
     "sofa",
     "cellar",
     "pot"
    ]
   ],
   "deck": [
    "tongs",
    "wardrobe",
    "razor",
    "lounge",
    "sponge",
    "pantry",
    "bathroom",
    "comb",
    "bed"
   ]
  },
  {
   "id": 41,
   "moves": 10,
   "categories": [
    {
     "name": "Trees",
     "words": [
      "birch",
      "poplar",
      "willow",
      "yew",
      "maple",
      "fir",
      "spruce",
      "pine"
     ]
    },
    {
     "name": "Weather",
     "words": [
      "cloud",
      "hail",
      "fog",
      "snow",
      "rain",
      "mist",
      "thunder",
      "sleet"
     ]
    },
    {
     "name": "Flowers",
     "words": [
      "lily",
      "iris",
      "lotus",
      "daffodil",
      "rose",
      "orchid",
      "pansy",
      "peony"
     ]
    },
    {
     "name": "Landforms",
     "words": [
      "island",
      "desert",
      "valley",
      "mountain",
      "glacier",
      "cliff",
      "lake",
      "canyon"
     ]
    }
   ],
   "columns": [
    [
     "rose",
     "sleet",
     "cliff",
     "peony",
     "cloud"
    ],
    [
     "island",
     "poplar",
     "mist"
    ],
    [
     "pansy",
     "snow",
     "yew",
     "daffodil"
    ],
    [
     "lotus",
     "canyon",
     "thunder"
    ],
    [
     "lake",
     "glacier",
     "willow",
     "maple"
    ],
    [
     "mountain",
     "hail",
     "pine",
     "iris"
    ]
   ],
   "deck": [
    "valley",
    "lily",
    "rain",
    "orchid",
    "fir",
    "birch",
    "spruce",
    "fog",
    "desert"
   ]
  },
  {
   "id": 42,
   "moves": 10,
   "categories": [
    {
     "name": "Dog breeds",
     "words": [
      "labrador",
      "corgi",
      "greyhound",
      "dalmatian",
      "pug",
      "collie",
      "beagle",
      "bulldog"
     ]
    },
    {
     "name": "Rodents",
     "words": [
      "chipmunk",
      "porcupine",
      "beaver",
      "hamster",
      "marmot",
      "vole",
      "squirrel",
      "lemming"
     ]
    },
    {
     "name": "Farm animals",
     "words": [
      "calf",
      "hen",
      "duck",
      "goat",
      "goose",
      "cow",
      "rooster",
      "pig"
     ]
    },
    {
     "name": "Wild cats",
     "words": [
      "lion",
      "bobcat",
      "panther",
      "tiger",
      "ocelot",
      "cougar",
      "lynx",
      "cheetah"
     ]
    }
   ],
   "columns": [
    [
     "collie",
     "rooster",
     "bobcat",
     "duck"
    ],
    [
     "tiger",
     "panther",
     "squirrel"
    ],
    [
     "beagle",
     "lion",
     "goat",
     "dalmatian"
    ],
    [
     "calf",
     "vole",
     "chipmunk"
    ],
    [
     "marmot",
     "corgi",
     "cougar",
     "beaver",
     "labrador"
    ],
    [
     "cheetah",
     "pig",
     "goose",
     "ocelot"
    ]
   ],
   "deck": [
    "porcupine",
    "bulldog",
    "hen",
    "cow",
    "greyhound",
    "lemming",
    "hamster",
    "pug",
    "lynx"
   ]
  },
  {
   "id": 43,
   "moves": 10,
   "categories": [
    {
     "name": "Fabrics",
     "words": [
      "suede",
      "satin",
      "linen",
      "nylon",
      "wool",
      "silk",
      "velvet",
      "tweed"
     ]
    },
    {
     "name": "Hats",
     "words": [
      "bowler",
      "stetson",
      "beret",
      "sombrero",
      "fedora",
      "turban",
      "visor",
      "helmet"
     ]
    },
    {
     "name": "Footwear",
     "words": [
      "stiletto",
      "sandal",
      "wellies",
      "clog",
      "loafer",
      "sneaker",
      "slipper",
      "moccasin"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "spool",
      "button",
      "bobbin",
      "seam",
      "zipper",
      "needle",
      "stitch",
      "thimble"
     ]
    }
   ],
   "columns": [
    [
     "loafer",
     "stiletto",
     "helmet"
    ],
    [
     "sombrero",
     "stitch",
     "linen"
    ],
    [
     "visor",
     "stetson",
     "needle",
     "velvet",
     "turban"
    ],
    [
     "silk",
     "bobbin",
     "wool",
     "sneaker"
    ],
    [
     "fedora",
     "slipper",
     "satin",
     "thimble",
     "sandal"
    ],
    [
     "spool",
     "beret",
     "wellies"
    ]
   ],
   "deck": [
    "clog",
    "seam",
    "moccasin",
    "button",
    "suede",
    "nylon",
    "zipper",
    "tweed",
    "bowler"
   ]
  },
  {
   "id": 44,
   "moves": 10,
   "categories": [
    {
     "name": "Fruits",
     "words": [
      "mango",
      "melon",
      "peach",
      "papaya",
      "grape",
      "apple",
      "banana",
      "cherry"
     ]
    },
    {
     "name": "Nuts",
     "words": [
      "walnut",
      "almond",
      "chestnut",
      "acorn",
      "pecan",
      "macadamia",
      "hazelnut",
      "pistachio"
     ]
    },
    {
     "name": "Breads",
     "words": [
      "rye",
      "pita",
      "brioche",
      "sourdough",
      "tortilla",
      "ciabatta",
      "baguette",
      "naan"
     ]
    },
    {
     "name": "Herbs and spices",
     "words": [
      "ginger",
      "paprika",
      "sage",
      "thyme",
      "mint",
      "dill",
      "oregano",
      "nutmeg"
     ]
    }
   ],
   "columns": [
    [
     "thyme",
     "naan",
     "pistachio"
    ],
    [
     "walnut",
     "ginger",
     "melon"
    ],
    [
     "ciabatta",
     "hazelnut",
     "baguette",
     "tortilla",
     "pecan"
    ],
    [
     "papaya",
     "rye",
     "apple",
     "banana",
     "paprika"
    ],
    [
     "oregano",
     "pita",
     "mint"
    ],
    [
     "almond",
     "nutmeg",
     "dill",
     "cherry"
    ]
   ],
   "deck": [
    "macadamia",
    "grape",
    "chestnut",
    "acorn",
    "sourdough",
    "peach",
    "brioche",
    "sage",
    "mango"
   ]
  },
  {
   "id": 45,
   "moves": 10,
   "categories": [
    {
     "name": "Insects",
     "words": [
      "ladybug",
      "beetle",
      "cricket",
      "mosquito",
      "flea",
      "bee",
      "gnat",
      "ant"
     ]
    },
    {
     "name": "In the night sky",
     "words": [
      "meteor",
      "moon",
      "comet",
      "aurora",
      "galaxy",
      "planet",
      "star",
      "nebula"
     ]
    },
    {
     "name": "Birds",
     "words": [
      "swan",
      "eagle",
      "parrot",
      "robin",
      "hawk",
      "heron",
      "pigeon",
      "wren"
     ]
    },
    {
     "name": "Made to fly",
     "words": [
      "airship",
      "drone",
      "blimp",
      "balloon",
      "glider",
      "frisbee",
      "jet",
      "zeppelin"
     ]
    }
   ],
   "columns": [
    [
     "star",
     "mosquito",
     "airship",
     "heron"
    ],
    [
     "nebula",
     "jet",
     "swan"
    ],
    [
     "balloon",
     "beetle",
     "eagle",
     "ant"
    ],
    [
     "pigeon",
     "ladybug",
     "wren",
     "comet"
    ],
    [
     "zeppelin",
     "gnat",
     "moon"
    ],
    [
     "bee",
     "glider",
     "galaxy",
     "drone",
     "meteor"
    ]
   ],
   "deck": [
    "robin",
    "flea",
    "planet",
    "frisbee",
    "cricket",
    "hawk",
    "aurora",
    "blimp",
    "parrot"
   ]
  },
  {
   "id": 46,
   "moves": 10,
   "categories": [
    {
     "name": "School supplies",
     "words": [
      "glue",
      "scissors",
      "folder",
      "notebook",
      "pencil",
      "crayon",
      "chalk",
      "marker"
     ]
    },
    {
     "name": "Workshop tools",
     "words": [
      "hammer",
      "crowbar",
      "pliers",
      "clamp",
      "wrench",
      "saw",
      "mallet",
      "sander"
     ]
    },
    {
     "name": "Workplaces",
     "words": [
      "library",
      "harbor",
      "lab",
      "studio",
      "mine",
      "factory",
      "salon",
      "office"
     ]
    },
    {
     "name": "Jobs",
     "words": [
      "judge",
      "painter",
      "dentist",
      "plumber",
      "nurse",
      "lawyer",
      "pilot",
      "teacher"
     ]
    }
   ],
   "columns": [
    [
     "salon",
     "glue",
     "library"
    ],
    [
     "pliers",
     "saw"
    ],
    [
     "mallet",
     "marker",
     "lawyer",
     "dentist",
     "chalk"
    ],
    [
     "crowbar",
     "plumber",
     "factory",
     "painter"
    ],
    [
     "sander",
     "nurse",
     "studio",
     "harbor",
     "teacher"
    ],
    [
     "office",
     "mine",
     "pilot",
     "judge"
    ]
   ],
   "deck": [
    "folder",
    "lab",
    "hammer",
    "pencil",
    "notebook",
    "wrench",
    "crayon",
    "scissors",
    "clamp"
   ]
  },
  {
   "id": 47,
   "moves": 10,
   "categories": [
    {
     "name": "Garden things",
     "words": [
      "mower",
      "hoe",
      "trowel",
      "gnome",
      "compost",
      "seeds",
      "shed",
      "hose"
     ]
    },
    {
     "name": "Workshop tools",
     "words": [
      "chisel",
      "hammer",
      "drill",
      "clamp",
      "wrench",
      "saw",
      "crowbar",
      "sander"
     ]
    },
    {
     "name": "Kitchen tools",
     "words": [
      "pan",
      "ladle",
      "pot",
      "spatula",
      "kettle",
      "tongs",
      "whisk",
      "sieve"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "seam",
      "spool",
      "zipper",
      "bobbin",
      "button",
      "thread",
      "needle",
      "stitch"
     ]
    }
   ],
   "columns": [
    [
     "tongs",
     "trowel",
     "shed"
    ],
    [
     "drill",
     "seam",
     "ladle"
    ],
    [
     "compost",
     "seeds",
     "button",
     "pan"
    ],
    [
     "whisk",
     "needle",
     "hammer",
     "saw"
    ],
    [
     "stitch",
     "sander",
     "clamp",
     "chisel"
    ],
    [
     "hoe",
     "wrench",
     "hose",
     "zipper",
     "mower"
    ]
   ],
   "deck": [
    "spatula",
    "spool",
    "kettle",
    "gnome",
    "sieve",
    "thread",
    "crowbar",
    "bobbin",
    "pot"
   ]
  },
  {
   "id": 48,
   "moves": 10,
   "categories": [
    {
     "name": "US states",
     "words": [
      "alaska",
      "iowa",
      "texas",
      "nevada",
      "florida",
      "maine",
      "montana",
      "oregon"
     ]
    },
    {
     "name": "Currencies",
     "words": [
      "euro",
      "won",
      "peso",
      "dollar",
      "rand",
      "dinar",
      "yuan",
      "franc"
     ]
    },
    {
     "name": "Capital cities",
     "words": [
      "london",
      "paris",
      "lima",
      "madrid",
      "rome",
      "dublin",
      "athens",
      "tokyo"
     ]
    },
    {
     "name": "Rivers",
     "words": [
      "mekong",
      "thames",
      "amazon",
      "nile",
      "danube",
      "ganges",
      "tigris",
      "yukon"
     ]
    }
   ],
   "columns": [
    [
     "rome",
     "tokyo",
     "peso"
    ],
    [
     "texas",
     "nevada",
     "oregon",
     "mekong"
    ],
    [
     "lima",
     "danube",
     "yukon"
    ],
    [
     "amazon",
     "dollar",
     "won",
     "alaska"
    ],
    [
     "maine",
     "franc",
     "nile",
     "dublin"
    ],
    [
     "iowa",
     "rand",
     "ganges",
     "yuan",
     "athens"
    ]
   ],
   "deck": [
    "tigris",
    "madrid",
    "florida",
    "dinar",
    "montana",
    "paris",
    "euro",
    "london",
    "thames"
   ]
  },
  {
   "id": 49,
   "moves": 10,
   "categories": [
    {
     "name": "Music words",
     "words": [
      "rhythm",
      "pitch",
      "harmony",
      "tempo",
      "scale",
      "octave",
      "melody",
      "note"
     ]
    },
    {
     "name": "Theater",
     "words": [
      "curtain",
      "script",
      "costume",
      "actor",
      "usher",
      "encore",
      "stage",
      "scene"
     ]
    },
    {
     "name": "Dances",
     "words": [
      "polka",
      "tango",
      "flamenco",
      "disco",
      "hula",
      "jive",
      "samba",
      "foxtrot"
     ]
    },
    {
     "name": "Painters",
     "words": [
      "matisse",
      "cezanne",
      "klimt",
      "goya",
      "vermeer",
      "monet",
      "picasso",
      "dali"
     ]
    }
   ],
   "columns": [
    [
     "tempo",
     "pitch"
    ],
    [
     "scene",
     "octave",
     "goya",
     "foxtrot"
    ],
    [
     "dali",
     "stage",
     "monet"
    ],
    [
     "actor",
     "vermeer",
     "hula",
     "disco",
     "costume"
    ],
    [
     "cezanne",
     "usher",
     "matisse",
     "samba"
    ],
    [
     "picasso",
     "scale",
     "note",
     "jive",
     "script"
    ]
   ],
   "deck": [
    "curtain",
    "tango",
    "polka",
    "harmony",
    "encore",
    "flamenco",
    "melody",
    "klimt",
    "rhythm"
   ]
  },
  {
   "id": 50,
   "moves": 10,
   "categories": [
    {
     "name": "Space travel",
     "words": [
      "crater",
      "orbit",
      "shuttle",
      "capsule",
      "rocket",
      "rover",
      "lander",
      "launch"
     ]
    },
    {
     "name": "Metals",
     "words": [
      "platinum",
      "cobalt",
      "lead",
      "zinc",
      "nickel",
      "iron",
      "silver",
      "gold"
     ]
    },
    {
     "name": "Gemstones",
     "words": [
      "ruby",
      "amethyst",
      "onyx",
      "topaz",
      "emerald",
      "opal",
      "pearl",
      "sapphire"
     ]
    },
    {
     "name": "Gases",
     "words": [
      "oxygen",
      "neon",
      "helium",
      "nitrogen",
      "chlorine",
      "hydrogen",
      "radon",
      "argon"
     ]
    }
   ],
   "columns": [
    [
     "orbit",
     "hydrogen",
     "pearl",
     "lander"
    ],
    [
     "iron",
     "silver",
     "amethyst",
     "cobalt"
    ],
    [
     "capsule",
     "launch",
     "radon"
    ],
    [
     "onyx",
     "emerald",
     "nitrogen",
     "crater",
     "ruby"
    ],
    [
     "neon",
     "opal",
     "chlorine",
     "rocket"
    ],
    [
     "helium",
     "platinum",
     "topaz"
    ]
   ],
   "deck": [
    "nickel",
    "argon",
    "zinc",
    "rover",
    "sapphire",
    "gold",
    "oxygen",
    "lead",
    "shuttle"
   ]
  },
  {
   "id": 51,
   "moves": 10,
   "categories": [
    {
     "name": "Rodents",
     "words": [
      "mouse",
      "capybara",
      "beaver",
      "rat",
      "hamster",
      "porcupine",
      "gerbil",
      "chipmunk"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "termite",
      "cricket",
      "fly",
      "beetle",
      "ladybug",
      "wasp",
      "moth",
      "mosquito"
     ]
    },
    {
     "name": "Sea animals",
     "words": [
      "lobster",
      "walrus",
      "octopus",
      "dolphin",
      "whale",
      "shark",
      "squid",
      "shrimp"
     ]
    },
    {
     "name": "Reptiles",
     "words": [
      "viper",
      "chameleon",
      "cobra",
      "turtle",
      "python",
      "gecko",
      "lizard",
      "alligator"
     ]
    }
   ],
   "columns": [
    [
     "squid",
     "walrus",
     "fly"
    ],
    [
     "shrimp",
     "shark",
     "python",
     "hamster",
     "termite"
    ],
    [
     "chipmunk",
     "cobra",
     "wasp",
     "whale",
     "octopus"
    ],
    [
     "moth",
     "alligator",
     "viper",
     "dolphin"
    ],
    [
     "gerbil",
     "rat"
    ],
    [
     "porcupine",
     "mouse",
     "turtle",
     "lizard"
    ]
   ],
   "deck": [
    "ladybug",
    "cricket",
    "capybara",
    "beetle",
    "gecko",
    "lobster",
    "mosquito",
    "chameleon",
    "beaver"
   ]
  },
  {
   "id": 52,
   "moves": 10,
   "categories": [
    {
     "name": "Appliances",
     "words": [
      "blender",
      "freezer",
      "microwave",
      "oven",
      "mixer",
      "juicer",
      "fridge",
      "toaster"
     ]
    },
    {
     "name": "Bathroom items",
     "words": [
      "sponge",
      "towel",
      "faucet",
      "razor",
      "shampoo",
      "comb",
      "toilet",
      "soap"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "bed",
      "shelf",
      "cabinet",
      "chair",
      "bench",
      "stool",
      "dresser",
      "desk"
     ]
    },
    {
     "name": "Rooms",
     "words": [
      "cellar",
      "porch",
      "bedroom",
      "garage",
      "kitchen",
      "pantry",
      "bathroom",
      "attic"
     ]
    }
   ],
   "columns": [
    [
     "faucet",
     "mixer",
     "dresser",
     "comb"
    ],
    [
     "toaster",
     "garage",
     "razor",
     "stool",
     "towel"
    ],
    [
     "pantry",
     "oven",
     "toilet",
     "bench"
    ],
    [
     "juicer",
     "bedroom",
     "sponge",
     "kitchen"
    ],
    [
     "microwave",
     "soap"
    ],
    [
     "fridge",
     "bathroom",
     "cabinet",
     "cellar"
    ]
   ],
   "deck": [
    "shampoo",
    "chair",
    "attic",
    "bed",
    "shelf",
    "blender",
    "freezer",
    "desk",
    "porch"
   ]
  },
  {
   "id": 53,
   "moves": 10,
   "categories": [
    {
     "name": "Weather",
     "words": [
      "cloud",
      "rain",
      "sleet",
      "frost",
      "drizzle",
      "wind",
      "snow",
      "storm"
     ]
    },
    {
     "name": "Flowers",
     "words": [
      "lily",
      "iris",
      "daisy",
      "tulip",
      "lotus",
      "poppy",
      "aster",
      "rose"
     ]
    },
    {
     "name": "Landforms",
     "words": [
      "cliff",
      "lake",
      "forest",
      "glacier",
      "mountain",
      "valley",
      "desert",
      "river"
     ]
    },
    {
     "name": "Trees",
     "words": [
      "oak",
      "beech",
      "elm",
      "birch",
      "cedar",
      "willow",
      "fir",
      "spruce"
     ]
    }
   ],
   "columns": [
    [
     "elm",
     "valley",
     "beech",
     "poppy"
    ],
    [
     "tulip",
     "spruce",
     "aster"
    ],
    [
     "forest",
     "cliff",
     "sleet",
     "frost"
    ],
    [
     "rose",
     "glacier",
     "cedar",
     "drizzle",
     "lake"
    ],
    [
     "storm",
     "desert"
    ],
    [
     "river",
     "wind",
     "lotus",
     "mountain",
     "rain"
    ]
   ],
   "deck": [
    "fir",
    "daisy",
    "lily",
    "snow",
    "cloud",
    "birch",
    "iris",
    "oak",
    "willow"
   ]
  },
  {
   "id": 54,
   "moves": 10,
   "categories": [
    {
     "name": "Baby animals",
     "words": [
      "tadpole",
      "kitten",
      "joey",
      "piglet",
      "duckling",
      "puppy",
      "foal",
      "lamb"
     ]
    },
    {
     "name": "Primates",
     "words": [
      "bonobo",
      "mandrill",
      "lemur",
      "chimp",
      "gibbon",
      "baboon",
      "marmoset",
      "gorilla"
     ]
    },
    {
     "name": "Dog breeds",
     "words": [
      "labrador",
      "dachshund",
      "corgi",
      "terrier",
      "poodle",
      "husky",
      "pug",
      "collie"
     ]
    },
    {
     "name": "Wild cats",
     "words": [
      "jaguar",
      "lion",
      "ocelot",
      "cougar",
      "tiger",
      "bobcat",
      "panther",
      "leopard"
     ]
    }
   ],
   "columns": [
    [
     "piglet",
     "leopard",
     "pug",
     "terrier"
    ],
    [
     "bobcat",
     "joey",
     "chimp",
     "tadpole"
    ],
    [
     "kitten",
     "cougar",
     "lemur"
    ],
    [
     "ocelot",
     "gibbon"
    ],
    [
     "lamb",
     "bonobo",
     "husky",
     "dachshund"
    ],
    [
     "duckling",
     "foal",
     "jaguar",
     "mandrill",
     "puppy",
     "baboon"
    ]
   ],
   "deck": [
    "poodle",
    "panther",
    "gorilla",
    "collie",
    "corgi",
    "tiger",
    "marmoset",
    "labrador",
    "lion"
   ]
  },
  {
   "id": 55,
   "moves": 10,
   "categories": [
    {
     "name": "Hats",
     "words": [
      "bonnet",
      "turban",
      "bowler",
      "beanie",
      "fedora",
      "stetson",
      "sombrero",
      "beret"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "thimble",
      "thread",
      "seam",
      "spool",
      "zipper",
      "bobbin",
      "button",
      "needle"
     ]
    },
    {
     "name": "Fabrics",
     "words": [
      "satin",
      "cotton",
      "nylon",
      "denim",
      "suede",
      "fleece",
      "linen",
      "silk"
     ]
    },
    {
     "name": "Footwear",
     "words": [
      "sandal",
      "stiletto",
      "slipper",
      "wellies",
      "sneaker",
      "clog",
      "moccasin",
      "loafer"
     ]
    }
   ],
   "columns": [
    [
     "beanie",
     "turban",
     "fedora",
     "denim"
    ],
    [
     "suede",
     "wellies",
     "bobbin",
     "moccasin"
    ],
    [
     "stetson",
     "beret",
     "sneaker"
    ],
    [
     "zipper",
     "nylon"
    ],
    [
     "thread",
     "slipper",
     "sombrero",
     "silk",
     "button"
    ],
    [
     "spool",
     "loafer",
     "stiletto",
     "clog",
     "needle"
    ]
   ],
   "deck": [
    "seam",
    "satin",
    "thimble",
    "linen",
    "fleece",
    "bowler",
    "cotton",
    "bonnet",
    "sandal"
   ]
  },
  {
   "id": 56,
   "moves": 10,
   "categories": [
    {
     "name": "Breads",
     "words": [
      "focaccia",
      "pita",
      "sourdough",
      "ciabatta",
      "tortilla",
      "brioche",
      "naan",
      "baguette"
     ]
    },
    {
     "name": "Grains",
     "words": [
      "barley",
      "wheat",
      "bulgur",
      "spelt",
      "sorghum",
      "rice",
      "oats",
      "quinoa"
     ]
    },
    {
     "name": "Vegetables",
     "words": [
      "cabbage",
      "pea",
      "spinach",
      "radish",
      "potato",
      "broccoli",
      "turnip",
      "lettuce"
     ]
    },
    {
     "name": "Fruits",
     "words": [
      "peach",
      "pear",
      "cherry",
      "plum",
      "grape",
      "lemon",
      "papaya",
      "apple"
     ]
    }
   ],
   "columns": [
    [
     "wheat",
     "plum",
     "potato",
     "peach"
    ],
    [
     "rice",
     "lemon",
     "focaccia"
    ],
    [
     "apple",
     "sourdough",
     "brioche",
     "ciabatta"
    ],
    [
     "bulgur",
     "lettuce",
     "quinoa",
     "pita",
     "naan"
    ],
    [
     "turnip",
     "baguette",
     "tortilla",
     "broccoli"
    ],
    [
     "cherry",
     "papaya",
     "barley"
    ]
   ],
   "deck": [
    "grape",
    "spelt",
    "pear",
    "radish",
    "spinach",
    "oats",
    "cabbage",
    "pea",
    "sorghum"
   ]
  },
  {
   "id": 57,
   "moves": 10,
   "categories": [
    {
     "name": "In the night sky",
     "words": [
      "aurora",
      "moon",
      "meteor",
      "comet",
      "star",
      "galaxy",
      "planet",
      "nebula"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "wasp",
      "fly",
      "bee",
      "termite",
      "ladybug",
      "beetle",
      "moth",
      "ant"
     ]
    },
    {
     "name": "Birds",
     "words": [
      "crow",
      "owl",
      "sparrow",
      "finch",
      "wren",
      "parrot",
      "heron",
      "robin"
     ]
    },
    {
     "name": "Made to fly",
     "words": [
      "rocket",
      "parachute",
      "plane",
      "blimp",
      "airship",
      "glider",
      "balloon",
      "frisbee"
     ]
    }
   ],
   "columns": [
    [
     "parrot",
     "star",
     "aurora",
     "balloon",
     "parachute"
    ],
    [
     "ladybug",
     "moth",
     "beetle",
     "crow"
    ],
    [
     "robin",
     "plane",
     "bee",
     "frisbee"
    ],
    [
     "airship",
     "planet",
     "ant"
    ],
    [
     "sparrow",
     "glider",
     "fly",
     "wren"
    ],
    [
     "finch",
     "meteor",
     "blimp"
    ]
   ],
   "deck": [
    "heron",
    "nebula",
    "galaxy",
    "rocket",
    "termite",
    "comet",
    "wasp",
    "moon",
    "owl"
   ]
  },
  {
   "id": 58,
   "moves": 10,
   "categories": [
    {
     "name": "Workplaces",
     "words": [
      "clinic",
      "gym",
      "hospital",
      "bakery",
      "mine",
      "office",
      "studio",
      "salon"
     ]
    },
    {
     "name": "Jobs",
     "words": [
      "baker",
      "chef",
      "painter",
      "dentist",
      "farmer",
      "doctor",
      "judge",
      "nurse"
     ]
    },
    {
     "name": "School supplies",
     "words": [
      "scissors",
      "crayon",
      "eraser",
      "backpack",
      "binder",
      "folder",
      "pencil",
      "notebook"
     ]
    },
    {
     "name": "Workshop tools",
     "words": [
      "mallet",
      "hammer",
      "chisel",
      "drill",
      "pliers",
      "wrench",
      "clamp",
      "saw"
     ]
    }
   ],
   "columns": [
    [
     "mine",
     "wrench",
     "chef",
     "clinic"
    ],
    [
     "dentist",
     "hospital",
     "baker",
     "binder"
    ],
    [
     "mallet",
     "notebook"
    ],
    [
     "folder",
     "drill",
     "doctor",
     "eraser",
     "nurse"
    ],
    [
     "pliers",
     "crayon",
     "hammer",
     "bakery"
    ],
    [
     "farmer",
     "office",
     "studio",
     "saw"
    ]
   ],
   "deck": [
    "pencil",
    "backpack",
    "judge",
    "gym",
    "scissors",
    "clamp",
    "salon",
    "painter",
    "chisel"
   ]
  },
  {
   "id": 59,
   "moves": 10,
   "categories": [
    {
     "name": "Garden things",
     "words": [
      "compost",
      "shed",
      "gnome",
      "mower",
      "trowel",
      "hose",
      "seeds",
      "hoe"
     ]
    },
    {
     "name": "Kitchen tools",
     "words": [
      "pan",
      "skillet",
      "peeler",
      "colander",
      "grater",
      "pot",
      "tongs",
      "whisk"
     ]
    },
    {
     "name": "Workshop tools",
     "words": [
      "crowbar",
      "hammer",
      "sander",
      "chisel",
      "mallet",
      "drill",
      "pliers",
      "saw"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "thimble",
      "stitch",
      "seam",
      "button",
      "zipper",
      "spool",
      "thread",
      "bobbin"
     ]
    }
   ],
   "columns": [
    [
     "tongs",
     "saw",
     "hose",
     "mower"
    ],
    [
     "hoe",
     "bobbin",
     "trowel",
     "mallet"
    ],
    [
     "whisk",
     "colander",
     "seam",
     "pliers"
    ],
    [
     "spool",
     "chisel",
     "seeds",
     "hammer"
    ],
    [
     "thread",
     "button",
     "pan",
     "crowbar"
    ],
    [
     "drill",
     "peeler",
     "thimble"
    ]
   ],
   "deck": [
    "pot",
    "stitch",
    "zipper",
    "sander",
    "shed",
    "grater",
    "compost",
    "gnome",
    "skillet"
   ]
  },
  {
   "id": 60,
   "moves": 11,
   "categories": [
    {
     "name": "Rivers",
     "words": [
      "volga",
      "seine",
      "rhine",
      "nile",
      "thames",
      "ganges",
      "amazon",
      "tigris"
     ]
    },
    {
     "name": "Capital cities",
     "words": [
      "athens",
      "rome",
      "oslo",
      "vienna",
      "london",
      "madrid",
      "dublin",
      "cairo"
     ]
    },
    {
     "name": "Countries",
     "words": [
      "peru",
      "greece",
      "norway",
      "kenya",
      "spain",
      "egypt",
      "india",
      "japan"
     ]
    },
    {
     "name": "Currencies",
     "words": [
      "rupee",
      "peso",
      "yen",
      "rand",
      "won",
      "euro",
      "dollar",
      "yuan"
     ]
    }
   ],
   "columns": [
    [
     "euro",
     "india",
     "cairo"
    ],
    [
     "rand",
     "greece",
     "won",
     "norway"
    ],
    [
     "japan",
     "amazon",
     "volga",
     "oslo"
    ],
    [
     "spain",
     "peso",
     "ganges"
    ],
    [
     "tigris",
     "yen",
     "kenya",
     "london"
    ],
    [
     "madrid",
     "dollar",
     "rhine",
     "athens"
    ]
   ],
   "deck": [
    "thames",
    "egypt",
    "seine",
    "yuan",
    "peru",
    "rome",
    "dublin",
    "nile",
    "rupee",
    "vienna"
   ]
  },
  {
   "id": 61,
   "moves": 11,
   "categories": [
    {
     "name": "Composers",
     "words": [
      "mozart",
      "verdi",
      "haydn",
      "brahms",
      "wagner",
      "bach",
      "handel",
      "chopin"
     ]
    },
    {
     "name": "Dances",
     "words": [
      "waltz",
      "rumba",
      "jive",
      "samba",
      "flamenco",
      "tango",
      "foxtrot",
      "hula"
     ]
    },
    {
     "name": "Theater",
     "words": [
      "encore",
      "curtain",
      "scene",
      "actor",
      "script",
      "stage",
      "costume",
      "usher"
     ]
    },
    {
     "name": "Instruments",
     "words": [
      "trumpet",
      "ukulele",
      "harp",
      "oboe",
      "banjo",
      "tuba",
      "guitar",
      "cello"
     ]
    }
   ],
   "columns": [
    [
     "bach",
     "flamenco",
     "guitar"
    ],
    [
     "handel",
     "harp",
     "brahms",
     "banjo",
     "trumpet"
    ],
    [
     "wagner",
     "costume",
     "encore"
    ],
    [
     "oboe",
     "mozart",
     "rumba",
     "actor"
    ],
    [
     "curtain",
     "usher",
     "chopin"
    ],
    [
     "hula",
     "script",
     "verdi",
     "waltz"
    ]
   ],
   "deck": [
    "jive",
    "tuba",
    "samba",
    "haydn",
    "ukulele",
    "foxtrot",
    "stage",
    "scene",
    "tango",
    "cello"
   ]
  },
  {
   "id": 62,
   "moves": 11,
   "categories": [
    {
     "name": "Gases",
     "words": [
      "neon",
      "oxygen",
      "hydrogen",
      "chlorine",
      "radon",
      "nitrogen",
      "helium",
      "argon"
     ]
    },
    {
     "name": "Gemstones",
     "words": [
      "jade",
      "garnet",
      "ruby",
      "topaz",
      "opal",
      "sapphire",
      "onyx",
      "pearl"
     ]
    },
    {
     "name": "Planets",
     "words": [
      "saturn",
      "mercury",
      "venus",
      "jupiter",
      "neptune",
      "mars",
      "uranus",
      "earth"
     ]
    },
    {
     "name": "Space travel",
     "words": [
      "booster",
      "lander",
      "rocket",
      "crater",
      "launch",
      "orbit",
      "rover",
      "capsule"
     ]
    }
   ],
   "columns": [
    [
     "argon",
     "sapphire",
     "capsule",
     "orbit"
    ],
    [
     "mars",
     "crater"
    ],
    [
     "lander",
     "venus",
     "mercury",
     "booster",
     "jade"
    ],
    [
     "garnet",
     "rover",
     "earth",
     "uranus"
    ],
    [
     "nitrogen",
     "oxygen",
     "radon",
     "chlorine",
     "rocket"
    ],
    [
     "jupiter",
     "opal"
    ]
   ],
   "deck": [
    "hydrogen",
    "topaz",
    "neon",
    "neptune",
    "ruby",
    "launch",
    "helium",
    "onyx",
    "saturn",
    "pearl"
   ]
  },
  {
   "id": 63,
   "moves": 11,
   "categories": [
    {
     "name": "Sea animals",
     "words": [
      "crab",
      "whale",
      "octopus",
      "lobster",
      "starfish",
      "seal",
      "eel",
      "walrus"
     ]
    },
    {
     "name": "Rodents",
     "words": [
      "porcupine",
      "squirrel",
      "chipmunk",
      "rat",
      "capybara",
      "gerbil",
      "beaver",
      "hamster"
     ]
    },
    {
     "name": "Reptiles",
     "words": [
      "cobra",
      "gecko",
      "viper",
      "crocodile",
      "iguana",
      "turtle",
      "chameleon",
      "tortoise"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "flea",
      "cricket",
      "gnat",
      "beetle",
      "bee",
      "moth",
      "mosquito",
      "wasp"
     ]
    }
   ],
   "columns": [
    [
     "octopus",
     "mosquito",
     "walrus",
     "eel"
    ],
    [
     "gecko",
     "cobra",
     "hamster"
    ],
    [
     "beaver",
     "beetle",
     "viper"
    ],
    [
     "seal",
     "chipmunk",
     "bee",
     "gerbil"
    ],
    [
     "gnat",
     "cricket",
     "turtle",
     "crab",
     "rat"
    ],
    [
     "crocodile",
     "capybara",
     "squirrel"
    ]
   ],
   "deck": [
    "whale",
    "tortoise",
    "lobster",
    "porcupine",
    "flea",
    "starfish",
    "chameleon",
    "wasp",
    "iguana",
    "moth"
   ]
  },
  {
   "id": 64,
   "moves": 11,
   "categories": [
    {
     "name": "Appliances",
     "words": [
      "freezer",
      "blender",
      "fridge",
      "oven",
      "toaster",
      "mixer",
      "juicer",
      "microwave"
     ]
    },
    {
     "name": "Rooms",
     "words": [
      "lounge",
      "hallway",
      "cellar",
      "pantry",
      "bedroom",
      "attic",
      "porch",
      "kitchen"
     ]
    },
    {
     "name": "Bathroom items",
     "words": [
      "towel",
      "faucet",
      "sponge",
      "razor",
      "bathtub",
      "shampoo",
      "toilet",
      "soap"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "couch",
      "cabinet",
      "shelf",
      "chair",
      "bench",
      "stool",
      "wardrobe",
      "sofa"
     ]
    }
   ],
   "columns": [
    [
     "shelf",
     "couch"
    ],
    [
     "wardrobe",
     "bedroom",
     "lounge",
     "oven"
    ],
    [
     "toaster",
     "juicer",
     "cellar",
     "bathtub"
    ],
    [
     "faucet",
     "fridge",
     "towel"
    ],
    [
     "shampoo",
     "hallway",
     "pantry",
     "blender"
    ],
    [
     "bench",
     "stool",
     "soap",
     "sponge",
     "toilet"
    ]
   ],
   "deck": [
    "attic",
    "kitchen",
    "porch",
    "freezer",
    "razor",
    "mixer",
    "cabinet",
    "microwave",
    "sofa",
    "chair"
   ]
  },
  {
   "id": 65,
   "moves": 11,
   "categories": [
    {
     "name": "Weather",
     "words": [
      "fog",
      "cloud",
      "hail",
      "thunder",
      "mist",
      "drizzle",
      "frost",
      "rain"
     ]
    },
    {
     "name": "Landforms",
     "words": [
      "island",
      "swamp",
      "beach",
      "valley",
      "mountain",
      "glacier",
      "desert",
      "lake"
     ]
    },
    {
     "name": "Trees",
     "words": [
      "yew",
      "oak",
      "poplar",
      "elm",
      "cedar",
      "maple",
      "birch",
      "beech"
     ]
    },
    {
     "name": "Flowers",
     "words": [
      "peony",
      "aster",
      "lotus",
      "iris",
      "tulip",
      "daisy",
      "poppy",
      "daffodil"
     ]
    }
   ],
   "columns": [
    [
     "maple",
     "peony",
     "cedar"
    ],
    [
     "lake",
     "oak",
     "iris"
    ],
    [
     "frost",
     "fog",
     "elm",
     "beach"
    ],
    [
     "hail",
     "daffodil",
     "mountain",
     "thunder",
     "desert"
    ],
    [
     "cloud",
     "drizzle",
     "mist"
    ],
    [
     "birch",
     "valley",
     "lotus",
     "tulip"
    ]
   ],
   "deck": [
    "poppy",
    "island",
    "beech",
    "yew",
    "swamp",
    "poplar",
    "daisy",
    "glacier",
    "rain",
    "aster"
   ]
  },
  {
   "id": 66,
   "moves": 11,
   "categories": [
    {
     "name": "Primates",
     "words": [
      "bonobo",
      "orangutan",
      "chimp",
      "gibbon",
      "mandrill",
      "lemur",
      "baboon",
      "marmoset"
     ]
    },
    {
     "name": "Wild cats",
     "words": [
      "lynx",
      "cheetah",
      "tiger",
      "lion",
      "panther",
      "bobcat",
      "ocelot",
      "leopard"
     ]
    },
    {
     "name": "Farm animals",
     "words": [
      "sheep",
      "calf",
      "donkey",
      "ox",
      "hen",
      "duck",
      "horse",
      "goose"
     ]
    },
    {
     "name": "Dog breeds",
     "words": [
      "labrador",
      "corgi",
      "bulldog",
      "dachshund",
      "greyhound",
      "terrier",
      "dalmatian",
      "beagle"
     ]
    }
   ],
   "columns": [
    [
     "bulldog",
     "sheep"
    ],
    [
     "ocelot",
     "duck",
     "lemur"
    ],
    [
     "marmoset",
     "terrier",
     "labrador",
     "baboon"
    ],
    [
     "calf",
     "orangutan",
     "mandrill",
     "bonobo"
    ],
    [
     "leopard",
     "beagle",
     "ox",
     "gibbon",
     "corgi"
    ],
    [
     "greyhound",
     "donkey",
     "lion",
     "lynx"
    ]
   ],
   "deck": [
    "tiger",
    "dalmatian",
    "cheetah",
    "chimp",
    "panther",
    "bobcat",
    "hen",
    "dachshund",
    "horse",
    "goose"
   ]
  },
  {
   "id": 67,
   "moves": 11,
   "categories": [
    {
     "name": "Footwear",
     "words": [
      "sandal",
      "stiletto",
      "loafer",
      "sneaker",
      "wellies",
      "slipper",
      "clog",
      "moccasin"
     ]
    },
    {
     "name": "Fabrics",
     "words": [
      "wool",
      "denim",
      "linen",
      "suede",
      "tweed",
      "satin",
      "silk",
      "velvet"
     ]
    },
    {
     "name": "Hats",
     "words": [
      "visor",
      "helmet",
      "beanie",
      "bonnet",
      "sombrero",
      "turban",
      "stetson",
      "bowler"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "thread",
      "bobbin",
      "thimble",
      "stitch",
      "needle",
      "button",
      "zipper",
      "spool"
     ]
    }
   ],
   "columns": [
    [
     "sneaker",
     "spool",
     "stiletto",
     "tweed",
     "button"
    ],
    [
     "sandal",
     "satin",
     "velvet",
     "suede"
    ],
    [
     "sombrero",
     "wellies",
     "moccasin",
     "visor"
    ],
    [
     "bowler",
     "clog",
     "denim"
    ],
    [
     "linen",
     "needle",
     "thread"
    ],
    [
     "loafer",
     "turban",
     "stitch"
    ]
   ],
   "deck": [
    "beanie",
    "wool",
    "thimble",
    "bobbin",
    "helmet",
    "stetson",
    "bonnet",
    "silk",
    "slipper",
    "zipper"
   ]
  },
  {
   "id": 68,
   "moves": 11,
   "categories": [
    {
     "name": "Fruits",
     "words": [
      "melon",
      "lime",
      "kiwi",
      "mango",
      "banana",
      "grape",
      "pear",
      "peach"
     ]
    },
    {
     "name": "Vegetables",
     "words": [
      "carrot",
      "broccoli",
      "spinach",
      "radish",
      "lettuce",
      "leek",
      "pea",
      "potato"
     ]
    },
    {
     "name": "Herbs and spices",
     "words": [
      "basil",
      "cumin",
      "parsley",
      "thyme",
      "sage",
      "cinnamon",
      "paprika",
      "dill"
     ]
    },
    {
     "name": "Nuts",
     "words": [
      "chestnut",
      "pecan",
      "walnut",
      "cashew",
      "macadamia",
      "acorn",
      "almond",
      "hazelnut"
     ]
    }
   ],
   "columns": [
    [
     "potato",
     "broccoli",
     "lettuce",
     "carrot"
    ],
    [
     "sage",
     "lime",
     "chestnut",
     "mango",
     "cumin"
    ],
    [
     "banana",
     "dill",
     "cashew",
     "pea"
    ],
    [
     "almond",
     "paprika"
    ],
    [
     "walnut",
     "acorn",
     "hazelnut"
    ],
    [
     "cinnamon",
     "grape",
     "thyme",
     "basil"
    ]
   ],
   "deck": [
    "kiwi",
    "radish",
    "pear",
    "parsley",
    "leek",
    "melon",
    "macadamia",
    "pecan",
    "spinach",
    "peach"
   ]
  },
  {
   "id": 69,
   "moves": 11,
   "categories": [
    {
     "name": "Insects",
     "words": [
      "flea",
      "ladybug",
      "gnat",
      "cricket",
      "ant",
      "fly",
      "termite",
      "bee"
     ]
    },
    {
     "name": "Made to fly",
     "words": [
      "rocket",
      "zeppelin",
      "plane",
      "drone",
      "parachute",
      "jet",
      "balloon",
      "glider"
     ]
    },
    {
     "name": "In the night sky",
     "words": [
      "meteor",
      "aurora",
      "moon",
      "comet",
      "star",
      "galaxy",
      "planet",
      "nebula"
     ]
    },
    {
     "name": "Birds",
     "words": [
      "swan",
      "pigeon",
      "hawk",
      "crow",
      "sparrow",
      "owl",
      "eagle",
      "robin"
     ]
    }
   ],
   "columns": [
    [
     "eagle",
     "comet",
     "aurora"
    ],
    [
     "zeppelin",
     "bee",
     "planet",
     "flea"
    ],
    [
     "meteor",
     "jet",
     "hawk"
    ],
    [
     "termite",
     "owl",
     "sparrow",
     "gnat",
     "rocket"
    ],
    [
     "balloon",
     "ant",
     "nebula"
    ],
    [
     "star",
     "fly",
     "cricket",
     "crow"
    ]
   ],
   "deck": [
    "ladybug",
    "plane",
    "drone",
    "parachute",
    "moon",
    "swan",
    "robin",
    "pigeon",
    "glider",
    "galaxy"
   ]
  },
  {
   "id": 70,
   "moves": 11,
   "categories": [
    {
     "name": "Workplaces",
     "words": [
      "bakery",
      "harbor",
      "lab",
      "library",
      "factory",
      "gym",
      "hospital",
      "clinic"
     ]
    },
    {
     "name": "School supplies",
     "words": [
      "chalk",
      "glue",
      "stapler",
      "pencil",
      "backpack",
      "eraser",
      "scissors",
      "binder"
     ]
    },
    {
     "name": "Workshop tools",
     "words": [
      "crowbar",
      "sander",
      "pliers",
      "chisel",
      "hammer",
      "wrench",
      "mallet",
      "drill"
     ]
    },
    {
     "name": "Jobs",
     "words": [
      "pilot",
      "judge",
      "dentist",
      "painter",
      "chef",
      "doctor",
      "baker",
      "plumber"
     ]
    }
   ],
   "columns": [
    [
     "drill",
     "pencil"
    ],
    [
     "doctor",
     "glue",
     "library",
     "sander"
    ],
    [
     "stapler",
     "gym",
     "dentist",
     "judge"
    ],
    [
     "chef",
     "wrench",
     "plumber"
    ],
    [
     "lab",
     "harbor",
     "binder",
     "factory"
    ],
    [
     "crowbar",
     "clinic",
     "baker",
     "hospital",
     "eraser"
    ]
   ],
   "deck": [
    "backpack",
    "hammer",
    "bakery",
    "painter",
    "chisel",
    "scissors",
    "chalk",
    "pilot",
    "mallet",
    "pliers"
   ]
  },
  {
   "id": 71,
   "moves": 11,
   "categories": [
    {
     "name": "Kitchen tools",
     "words": [
      "kettle",
      "ladle",
      "spatula",
      "skillet",
      "grater",
      "pan",
      "colander",
      "peeler"
     ]
    },
    {
     "name": "School supplies",
     "words": [
      "chalk",
      "crayon",
      "folder",
      "stapler",
      "glue",
      "marker",
      "notebook",
      "backpack"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "seam",
      "thimble",
      "needle",
      "bobbin",
      "stitch",
      "zipper",
      "spool",
      "button"
     ]
    },
    {
     "name": "Garden things",
     "words": [
      "rake",
      "gnome",
      "trowel",
      "hose",
      "shed",
      "mower",
      "compost",
      "hoe"
     ]
    }
   ],
   "columns": [
    [
     "spool",
     "kettle",
     "button"
    ],
    [
     "bobbin",
     "compost",
     "folder",
     "needle"
    ],
    [
     "thimble",
     "trowel"
    ],
    [
     "grater",
     "shed",
     "mower",
     "backpack"
    ],
    [
     "peeler",
     "zipper",
     "hose",
     "glue",
     "gnome"
    ],
    [
     "crayon",
     "skillet",
     "notebook",
     "marker"
    ]
   ],
   "deck": [
    "spatula",
    "seam",
    "hoe",
    "stapler",
    "colander",
    "chalk",
    "stitch",
    "pan",
    "rake",
    "ladle"
   ]
  },
  {
   "id": 72,
   "moves": 11,
   "categories": [
    {
     "name": "US states",
     "words": [
      "alaska",
      "ohio",
      "nevada",
      "idaho",
      "maine",
      "florida",
      "iowa",
      "montana"
     ]
    },
    {
     "name": "Rivers",
     "words": [
      "rhine",
      "seine",
      "yukon",
      "volga",
      "danube",
      "mekong",
      "thames",
      "ganges"
     ]
    },
    {
     "name": "Capital cities",
     "words": [
      "berlin",
      "paris",
      "lima",
      "tokyo",
      "madrid",
      "rome",
      "london",
      "dublin"
     ]
    },
    {
     "name": "Countries",
     "words": [
      "norway",
      "egypt",
      "brazil",
      "spain",
      "canada",
      "peru",
      "france",
      "greece"
     ]
    }
   ],
   "columns": [
    [
     "lima",
     "egypt",
     "ganges"
    ],
    [
     "dublin",
     "madrid",
     "montana"
    ],
    [
     "seine",
     "greece",
     "danube"
    ],
    [
     "norway",
     "yukon",
     "rhine",
     "iowa"
    ],
    [
     "rome",
     "canada",
     "peru",
     "mekong"
    ],
    [
     "volga",
     "france",
     "thames",
     "ohio",
     "london"
    ]
   ],
   "deck": [
    "nevada",
    "maine",
    "florida",
    "berlin",
    "idaho",
    "spain",
    "brazil",
    "alaska",
    "paris",
    "tokyo"
   ]
  },
  {
   "id": 73,
   "moves": 11,
   "categories": [
    {
     "name": "Painters",
     "words": [
      "degas",
      "renoir",
      "monet",
      "cezanne",
      "goya",
      "matisse",
      "vermeer",
      "klimt"
     ]
    },
    {
     "name": "Dances",
     "words": [
      "ballet",
      "waltz",
      "disco",
      "rumba",
      "polka",
      "samba",
      "jive",
      "foxtrot"
     ]
    },
    {
     "name": "Instruments",
     "words": [
      "harp",
      "violin",
      "trumpet",
      "ukulele",
      "flute",
      "piano",
      "drum",
      "tuba"
     ]
    },
    {
     "name": "Music words",
     "words": [
      "beat",
      "chord",
      "pitch",
      "tempo",
      "melody",
      "scale",
      "octave",
      "rhythm"
     ]
    }
   ],
   "columns": [
    [
     "cezanne",
     "scale",
     "piano"
    ],
    [
     "harp",
     "vermeer",
     "chord",
     "tempo",
     "degas"
    ],
    [
     "goya",
     "melody",
     "klimt",
     "beat"
    ],
    [
     "pitch",
     "trumpet",
     "rumba"
    ],
    [
     "rhythm",
     "matisse",
     "renoir"
    ],
    [
     "drum",
     "disco",
     "jive",
     "tuba"
    ]
   ],
   "deck": [
    "violin",
    "polka",
    "foxtrot",
    "ballet",
    "monet",
    "flute",
    "ukulele",
    "samba",
    "waltz",
    "octave"
   ]
  },
  {
   "id": 74,
   "moves": 11,
   "categories": [
    {
     "name": "Gases",
     "words": [
      "radon",
      "chlorine",
      "neon",
      "nitrogen",
      "argon",
      "oxygen",
      "helium",
      "hydrogen"
     ]
    },
    {
     "name": "Gemstones",
     "words": [
      "garnet",
      "amethyst",
      "jade",
      "emerald",
      "topaz",
      "pearl",
      "opal",
      "onyx"
     ]
    },
    {
     "name": "Space travel",
     "words": [
      "booster",
      "shuttle",
      "crater",
      "launch",
      "rocket",
      "capsule",
      "lander",
      "rover"
     ]
    },
    {
     "name": "Metals",
     "words": [
      "copper",
      "tin",
      "zinc",
      "gold",
      "silver",
      "lead",
      "platinum",
      "nickel"
     ]
    }
   ],
   "columns": [
    [
     "pearl",
     "nitrogen",
     "hydrogen",
     "emerald"
    ],
    [
     "silver",
     "capsule",
     "topaz",
     "tin"
    ],
    [
     "gold",
     "rocket",
     "opal"
    ],
    [
     "launch",
     "copper",
     "oxygen"
    ],
    [
     "neon",
     "amethyst",
     "lead",
     "garnet"
    ],
    [
     "crater",
     "jade",
     "helium",
     "zinc"
    ]
   ],
   "deck": [
    "nickel",
    "rover",
    "chlorine",
    "radon",
    "booster",
    "argon",
    "onyx",
    "shuttle",
    "lander",
    "platinum"
   ]
  },
  {
   "id": 75,
   "moves": 11,
   "categories": [
    {
     "name": "Fire___",
     "words": [
      "fly",
      "side",
      "arm",
      "place",
      "cracker",
      "truck",
      "wood",
      "pit"
     ]
    },
    {
     "name": "___fish",
     "words": [
      "gold",
      "angel",
      "sun",
      "lion",
      "shell",
      "sword",
      "monk",
      "jelly"
     ]
    },
    {
     "name": "___house",
     "words": [
      "club",
      "bird",
      "play",
      "glass",
      "farm",
      "court",
      "ware",
      "green"
     ]
    },
    {
     "name": "___ball",
     "words": [
      "snow",
      "meat",
      "base",
      "dodge",
      "pin",
      "eye",
      "foot",
      "hand"
     ]
    }
   ],
   "columns": [
    [
     "lion",
     "meat",
     "pin"
    ],
    [
     "farm",
     "arm",
     "fly",
     "shell"
    ],
    [
     "sun",
     "cracker",
     "pit",
     "jelly",
     "snow"
    ],
    [
     "angel",
     "court",
     "club"
    ],
    [
     "play",
     "bird",
     "hand"
    ],
    [
     "monk",
     "truck",
     "glass",
     "gold"
    ]
   ],
   "deck": [
    "ware",
    "wood",
    "base",
    "foot",
    "place",
    "sword",
    "dodge",
    "green",
    "eye",
    "side"
   ]
  },
  {
   "id": 76,
   "moves": 11,
   "categories": [
    {
     "name": "Rain___",
     "words": [
      "bow",
      "check",
      "water",
      "forest",
      "fall",
      "drop",
      "storm",
      "coat"
     ]
    },
    {
     "name": "Sun___",
     "words": [
      "block",
      "glasses",
      "beam",
      "screen",
      "flower",
      "rise",
      "dial",
      "shine"
     ]
    },
    {
     "name": "Palindromes",
     "words": [
      "tenet",
      "solos",
      "radar",
      "refer",
      "stats",
      "level",
      "kayak",
      "racecar"
     ]
    },
    {
     "name": "Silent K words",
     "words": [
      "know",
      "knight",
      "knot",
      "knob",
      "knuckle",
      "knife",
      "knit",
      "knock"
     ]
    }
   ],
   "columns": [
    [
     "radar",
     "storm",
     "solos"
    ],
    [
     "knife",
     "beam",
     "dial",
     "forest"
    ],
    [
     "stats",
     "refer",
     "know"
    ],
    [
     "knot",
     "shine",
     "rise",
     "level",
     "screen"
    ],
    [
     "racecar",
     "coat"
    ],
    [
     "block",
     "knit",
     "check",
     "drop",
     "tenet"
    ]
   ],
   "deck": [
    "flower",
    "water",
    "kayak",
    "knight",
    "knob",
    "knuckle",
    "knock",
    "glasses",
    "fall",
    "bow"
   ]
  },
  {
   "id": 77,
   "moves": 11,
   "categories": [
    {
     "name": "Sea animals",
     "words": [
      "dolphin",
      "shrimp",
      "squid",
      "whale",
      "shark",
      "starfish",
      "octopus",
      "seal"
     ]
    },
    {
     "name": "Reptiles",
     "words": [
      "python",
      "tortoise",
      "iguana",
      "crocodile",
      "alligator",
      "lizard",
      "turtle",
      "cobra"
     ]
    },
    {
     "name": "Rodents",
     "words": [
      "lemming",
      "mouse",
      "vole",
      "marmot",
      "beaver",
      "gerbil",
      "capybara",
      "squirrel"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "moth",
      "ant",
      "termite",
      "gnat",
      "cricket",
      "wasp",
      "ladybug",
      "beetle"
     ]
    }
   ],
   "columns": [
    [
     "cobra",
     "ladybug",
     "seal",
     "mouse"
    ],
    [
     "squid",
     "lizard",
     "beetle"
    ],
    [
     "capybara",
     "moth",
     "octopus",
     "lemming"
    ],
    [
     "cricket",
     "beaver",
     "gnat"
    ],
    [
     "iguana",
     "turtle",
     "tortoise"
    ],
    [
     "ant",
     "termite",
     "shrimp",
     "squirrel",
     "crocodile"
    ]
   ],
   "deck": [
    "starfish",
    "gerbil",
    "wasp",
    "shark",
    "alligator",
    "python",
    "marmot",
    "dolphin",
    "whale",
    "vole"
   ]
  },
  {
   "id": 78,
   "moves": 11,
   "categories": [
    {
     "name": "Appliances",
     "words": [
      "blender",
      "freezer",
      "oven",
      "mixer",
      "juicer",
      "fridge",
      "toaster",
      "microwave"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "table",
      "bed",
      "dresser",
      "bench",
      "desk",
      "cabinet",
      "stool",
      "shelf"
     ]
    },
    {
     "name": "Rooms",
     "words": [
      "garage",
      "bathroom",
      "cellar",
      "hallway",
      "attic",
      "porch",
      "kitchen",
      "lounge"
     ]
    },
    {
     "name": "Bathroom items",
     "words": [
      "comb",
      "sponge",
      "bathtub",
      "faucet",
      "razor",
      "shampoo",
      "towel",
      "soap"
     ]
    }
   ],
   "columns": [
    [
     "sponge",
     "oven"
    ],
    [
     "dresser",
     "fridge",
     "shampoo",
     "faucet",
     "shelf"
    ],
    [
     "razor",
     "table",
     "cellar"
    ],
    [
     "microwave",
     "towel",
     "desk",
     "comb"
    ],
    [
     "cabinet",
     "mixer",
     "bathroom",
     "lounge"
    ],
    [
     "hallway",
     "bathtub",
     "toaster",
     "bed"
    ]
   ],
   "deck": [
    "blender",
    "porch",
    "attic",
    "soap",
    "kitchen",
    "juicer",
    "garage",
    "stool",
    "freezer",
    "bench"
   ]
  },
  {
   "id": 79,
   "moves": 11,
   "categories": [
    {
     "name": "Landforms",
     "words": [
      "beach",
      "forest",
      "river",
      "cliff",
      "swamp",
      "canyon",
      "island",
      "lake"
     ]
    },
    {
     "name": "Flowers",
     "words": [
      "lily",
      "orchid",
      "pansy",
      "daffodil",
      "iris",
      "lotus",
      "daisy",
      "poppy"
     ]
    },
    {
     "name": "Trees",
     "words": [
      "pine",
      "fir",
      "spruce",
      "maple",
      "elm",
      "beech",
      "cedar",
      "oak"
     ]
    },
    {
     "name": "Weather",
     "words": [
      "snow",
      "cloud",
      "sleet",
      "wind",
      "storm",
      "thunder",
      "hail",
      "fog"
     ]
    }
   ],
   "columns": [
    [
     "spruce",
     "snow",
     "beech",
     "elm"
    ],
    [
     "daisy",
     "maple",
     "wind"
    ],
    [
     "pansy",
     "sleet",
     "storm",
     "forest"
    ],
    [
     "island",
     "daffodil",
     "swamp",
     "fir"
    ],
    [
     "fog",
     "hail",
     "oak"
    ],
    [
     "cedar",
     "river",
     "pine",
     "canyon"
    ]
   ],
   "deck": [
    "cliff",
    "iris",
    "lily",
    "cloud",
    "lotus",
    "lake",
    "beach",
    "thunder",
    "poppy",
    "orchid"
   ]
  },
  {
   "id": 80,
   "moves": 11,
   "categories": [
    {
     "name": "Dog breeds",
     "words": [
      "poodle",
      "husky",
      "collie",
      "corgi",
      "greyhound",
      "dalmatian",
      "bulldog",
      "beagle"
     ]
    },
    {
     "name": "Wild cats",
     "words": [
      "jaguar",
      "cougar",
      "cheetah",
      "lynx",
      "tiger",
      "lion",
      "bobcat",
      "panther"
     ]
    },
    {
     "name": "Baby animals",
     "words": [
      "chick",
      "tadpole",
      "kitten",
      "piglet",
      "joey",
      "fawn",
      "cub",
      "lamb"
     ]
    },
    {
     "name": "Primates",
     "words": [
      "lemur",
      "bonobo",
      "gibbon",
      "mandrill",
      "chimp",
      "orangutan",
      "gorilla",
      "baboon"
     ]
    }
   ],
   "columns": [
    [
     "bonobo",
     "tiger",
     "piglet"
    ],
    [
     "mandrill",
     "fawn",
     "kitten",
     "jaguar"
    ],
    [
     "lion",
     "poodle",
     "gibbon"
    ],
    [
     "joey",
     "corgi",
     "panther",
     "gorilla"
    ],
    [
     "orangutan",
     "bobcat",
     "lamb"
    ],
    [
     "chimp",
     "dalmatian",
     "beagle",
     "chick",
     "cougar"
    ]
   ],
   "deck": [
    "bulldog",
    "collie",
    "baboon",
    "cub",
    "lynx",
    "husky",
    "greyhound",
    "cheetah",
    "tadpole",
    "lemur"
   ]
  },
  {
   "id": 81,
   "moves": 11,
   "categories": [
    {
     "name": "Footwear",
     "words": [
      "sandal",
      "stiletto",
      "wellies",
      "loafer",
      "clog",
      "sneaker",
      "moccasin",
      "slipper"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "seam",
      "thread",
      "zipper",
      "needle",
      "stitch",
      "button",
      "spool",
      "bobbin"
     ]
    },
    {
     "name": "Hats",
     "words": [
      "helmet",
      "fedora",
      "beret",
      "visor",
      "sombrero",
      "bonnet",
      "stetson",
      "beanie"
     ]
    },
    {
     "name": "Fabrics",
     "words": [
      "wool",
      "fleece",
      "cotton",
      "nylon",
      "tweed",
      "linen",
      "silk",
      "suede"
     ]
    }
   ],
   "columns": [
    [
     "beanie",
     "visor",
     "fedora"
    ],
    [
     "stiletto",
     "stetson",
     "cotton"
    ],
    [
     "seam",
     "sombrero",
     "clog"
    ],
    [
     "suede",
     "stitch",
     "slipper",
     "tweed"
    ],
    [
     "nylon",
     "beret",
     "thread",
     "needle",
     "spool",
     "wellies"
    ],
    [
     "bobbin",
     "wool",
     "button"
    ]
   ],
   "deck": [
    "helmet",
    "bonnet",
    "sneaker",
    "fleece",
    "moccasin",
    "loafer",
    "linen",
    "silk",
    "zipper",
    "sandal"
   ]
  },
  {
   "id": 82,
   "moves": 11,
   "categories": [
    {
     "name": "Herbs and spices",
     "words": [
      "cinnamon",
      "mint",
      "thyme",
      "sage",
      "paprika",
      "basil",
      "oregano",
      "cumin"
     ]
    },
    {
     "name": "Breads",
     "words": [
      "tortilla",
      "focaccia",
      "sourdough",
      "ciabatta",
      "pita",
      "brioche",
      "baguette",
      "naan"
     ]
    },
    {
     "name": "Vegetables",
     "words": [
      "turnip",
      "cabbage",
      "onion",
      "carrot",
      "celery",
      "potato",
      "pea",
      "leek"
     ]
    },
    {
     "name": "Grains",
     "words": [
      "quinoa",
      "rice",
      "wheat",
      "bulgur",
      "oats",
      "couscous",
      "sorghum",
      "millet"
     ]
    }
   ],
   "columns": [
    [
     "carrot",
     "couscous",
     "tortilla"
    ],
    [
     "potato",
     "oats",
     "cabbage",
     "sage",
     "pea"
    ],
    [
     "oregano",
     "baguette",
     "mint"
    ],
    [
     "cumin",
     "brioche",
     "turnip",
     "millet"
    ],
    [
     "sourdough",
     "bulgur",
     "basil",
     "cinnamon"
    ],
    [
     "celery",
     "naan",
     "onion"
    ]
   ],
   "deck": [
    "sorghum",
    "ciabatta",
    "leek",
    "pita",
    "quinoa",
    "wheat",
    "focaccia",
    "thyme",
    "rice",
    "paprika"
   ]
  },
  {
   "id": 83,
   "moves": 11,
   "categories": [
    {
     "name": "Birds",
     "words": [
      "swan",
      "pigeon",
      "heron",
      "owl",
      "hawk",
      "wren",
      "crow",
      "finch"
     ]
    },
    {
     "name": "In the night sky",
     "words": [
      "aurora",
      "meteor",
      "moon",
      "comet",
      "nebula",
      "star",
      "galaxy",
      "planet"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "flea",
      "fly",
      "mosquito",
      "ladybug",
      "gnat",
      "ant",
      "moth",
      "termite"
     ]
    },
    {
     "name": "Made to fly",
     "words": [
      "zeppelin",
      "blimp",
      "frisbee",
      "drone",
      "jet",
      "rocket",
      "plane",
      "parachute"
     ]
    }
   ],
   "columns": [
    [
     "planet",
     "galaxy",
     "moth",
     "parachute"
    ],
    [
     "star",
     "moon",
     "aurora"
    ],
    [
     "flea",
     "crow",
     "heron"
    ],
    [
     "pigeon",
     "termite",
     "ant"
    ],
    [
     "wren",
     "frisbee",
     "comet",
     "zeppelin",
     "fly"
    ],
    [
     "gnat",
     "ladybug",
     "rocket",
     "plane"
    ]
   ],
   "deck": [
    "hawk",
    "drone",
    "owl",
    "blimp",
    "swan",
    "nebula",
    "mosquito",
    "jet",
    "meteor",
    "finch"
   ]
  },
  {
   "id": 84,
   "moves": 11,
   "categories": [
    {
     "name": "Workshop tools",
     "words": [
      "clamp",
      "pliers",
      "chisel",
      "mallet",
      "saw",
      "drill",
      "wrench",
      "sander"
     ]
    },
    {
     "name": "Workplaces",
     "words": [
      "gym",
      "clinic",
      "lab",
      "office",
      "studio",
      "mine",
      "harbor",
      "hospital"
     ]
    },
    {
     "name": "School supplies",
     "words": [
      "binder",
      "eraser",
      "glue",
      "notebook",
      "marker",
      "chalk",
      "pencil",
      "stapler"
     ]
    },
    {
     "name": "Jobs",
     "words": [
      "teacher",
      "farmer",
      "lawyer",
      "dentist",
      "judge",
      "nurse",
      "plumber",
      "doctor"
     ]
    }
   ],
   "columns": [
    [
     "chalk",
     "lawyer"
    ],
    [
     "saw",
     "office",
     "wrench",
     "pliers",
     "nurse"
    ],
    [
     "sander",
     "farmer",
     "dentist",
     "mallet"
    ],
    [
     "teacher",
     "lab",
     "pencil"
    ],
    [
     "mine",
     "chisel",
     "hospital",
     "binder"
    ],
    [
     "doctor",
     "judge",
     "eraser",
     "drill"
    ]
   ],
   "deck": [
    "clinic",
    "notebook",
    "clamp",
    "harbor",
    "stapler",
    "studio",
    "glue",
    "marker",
    "plumber",
    "gym"
   ]
  },
  {
   "id": 85,
   "moves": 11,
   "categories": [
    {
     "name": "Sewing kit",
     "words": [
      "thimble",
      "seam",
      "thread",
      "zipper",
      "bobbin",
      "stitch",
      "button",
      "needle"
     ]
    },
    {
     "name": "Garden things",
     "words": [
      "rake",
      "seeds",
      "shed",
      "mower",
      "hose",
      "gnome",
      "trowel",
      "compost"
     ]
    },
    {
     "name": "Kitchen tools",
     "words": [
      "sieve",
      "pot",
      "grater",
      "skillet",
      "pan",
      "kettle",
      "spatula",
      "colander"
     ]
    },
    {
     "name": "School supplies",
     "words": [
      "folder",
      "crayon",
      "notebook",
      "binder",
      "pencil",
      "backpack",
      "marker",
      "eraser"
     ]
    }
   ],
   "columns": [
    [
     "mower",
     "backpack",
     "spatula"
    ],
    [
     "needle",
     "gnome",
     "crayon"
    ],
    [
     "seam",
     "trowel",
     "eraser"
    ],
    [
     "seeds",
     "grater",
     "thimble",
     "pot"
    ],
    [
     "binder",
     "folder",
     "pan",
     "button"
    ],
    [
     "colander",
     "skillet",
     "notebook",
     "rake",
     "pencil"
    ]
   ],
   "deck": [
    "shed",
    "thread",
    "zipper",
    "marker",
    "bobbin",
    "compost",
    "stitch",
    "sieve",
    "kettle",
    "hose"
   ]
  },
  {
   "id": 86,
   "moves": 11,
   "categories": [
    {
     "name": "US states",
     "words": [
      "kansas",
      "utah",
      "texas",
      "alaska",
      "florida",
      "iowa",
      "maine",
      "oregon"
     ]
    },
    {
     "name": "Capital cities",
     "words": [
      "paris",
      "lima",
      "oslo",
      "vienna",
      "athens",
      "cairo",
      "berlin",
      "dublin"
     ]
    },
    {
     "name": "Currencies",
     "words": [
      "dollar",
      "rupee",
      "franc",
      "yen",
      "dinar",
      "won",
      "euro",
      "rand"
     ]
    },
    {
     "name": "Rivers",
     "words": [
      "yukon",
      "amazon",
      "volga",
      "seine",
      "danube",
      "nile",
      "mekong",
      "tigris"
     ]
    }
   ],
   "columns": [
    [
     "yen",
     "rupee",
     "amazon"
    ],
    [
     "nile",
     "kansas",
     "yukon"
    ],
    [
     "euro",
     "maine",
     "oslo",
     "berlin",
     "utah"
    ],
    [
     "franc",
     "cairo",
     "dollar",
     "seine"
    ],
    [
     "danube",
     "florida",
     "vienna"
    ],
    [
     "alaska",
     "tigris",
     "rand",
     "volga"
    ]
   ],
   "deck": [
    "paris",
    "dublin",
    "oregon",
    "lima",
    "dinar",
    "mekong",
    "texas",
    "athens",
    "won",
    "iowa"
   ]
  },
  {
   "id": 87,
   "moves": 11,
   "categories": [
    {
     "name": "Dances",
     "words": [
      "polka",
      "flamenco",
      "disco",
      "rumba",
      "waltz",
      "hula",
      "tango",
      "samba"
     ]
    },
    {
     "name": "Painters",
     "words": [
      "dali",
      "degas",
      "renoir",
      "picasso",
      "goya",
      "cezanne",
      "klimt",
      "matisse"
     ]
    },
    {
     "name": "Theater",
     "words": [
      "script",
      "curtain",
      "actor",
      "stage",
      "encore",
      "costume",
      "usher",
      "scene"
     ]
    },
    {
     "name": "Composers",
     "words": [
      "vivaldi",
      "liszt",
      "handel",
      "verdi",
      "mozart",
      "wagner",
      "chopin",
      "haydn"
     ]
    }
   ],
   "columns": [
    [
     "goya",
     "tango",
     "haydn",
     "matisse"
    ],
    [
     "samba",
     "hula",
     "renoir"
    ],
    [
     "klimt",
     "curtain",
     "script"
    ],
    [
     "polka",
     "picasso",
     "verdi"
    ],
    [
     "cezanne",
     "actor",
     "handel",
     "degas"
    ],
    [
     "liszt",
     "disco",
     "scene",
     "rumba",
     "chopin"
    ]
   ],
   "deck": [
    "flamenco",
    "dali",
    "stage",
    "waltz",
    "usher",
    "wagner",
    "costume",
    "encore",
    "mozart",
    "vivaldi"
   ]
  },
  {
   "id": 88,
   "moves": 11,
   "categories": [
    {
     "name": "Gemstones",
     "words": [
      "sapphire",
      "emerald",
      "jade",
      "ruby",
      "amethyst",
      "garnet",
      "pearl",
      "onyx"
     ]
    },
    {
     "name": "Gases",
     "words": [
      "helium",
      "hydrogen",
      "neon",
      "nitrogen",
      "chlorine",
      "oxygen",
      "radon",
      "argon"
     ]
    },
    {
     "name": "Space travel",
     "words": [
      "booster",
      "shuttle",
      "orbit",
      "lander",
      "capsule",
      "rocket",
      "launch",
      "crater"
     ]
    },
    {
     "name": "Planets",
     "words": [
      "jupiter",
      "mercury",
      "saturn",
      "neptune",
      "earth",
      "venus",
      "mars",
      "uranus"
     ]
    }
   ],
   "columns": [
    [
     "rocket",
     "radon",
     "jade"
    ],
    [
     "shuttle",
     "orbit",
     "neptune",
     "nitrogen"
    ],
    [
     "saturn",
     "onyx",
     "chlorine"
    ],
    [
     "amethyst",
     "lander",
     "crater"
    ],
    [
     "hydrogen",
     "pearl",
     "argon",
     "garnet",
     "capsule"
    ],
    [
     "helium",
     "mars",
     "earth",
     "uranus"
    ]
   ],
   "deck": [
    "neon",
    "launch",
    "venus",
    "jupiter",
    "booster",
    "ruby",
    "sapphire",
    "mercury",
    "oxygen",
    "emerald"
   ]
  },
  {
   "id": 89,
   "moves": 11,
   "categories": [
    {
     "name": "___ball",
     "words": [
      "volley",
      "gum",
      "basket",
      "base",
      "dodge",
      "snow",
      "pin",
      "meat"
     ]
    },
    {
     "name": "___house",
     "words": [
      "light",
      "dog",
      "tree",
      "boat",
      "green",
      "ware",
      "club",
      "farm"
     ]
    },
    {
     "name": "___cake",
     "words": [
      "pan",
      "carrot",
      "sponge",
      "short",
      "fruit",
      "cup",
      "crab",
      "pound"
     ]
    },
    {
     "name": "Fire___",
     "words": [
      "proof",
      "alarm",
      "works",
      "truck",
      "wood",
      "fly",
      "side",
      "pit"
     ]
    }
   ],
   "columns": [
    [
     "side",
     "fly",
     "boat"
    ],
    [
     "light",
     "cup",
     "base"
    ],
    [
     "tree",
     "pin",
     "pound",
     "fruit",
     "gum"
    ],
    [
     "club",
     "alarm",
     "snow"
    ],
    [
     "ware",
     "green",
     "basket"
    ],
    [
     "pit",
     "wood",
     "crab",
     "pan",
     "volley"
    ]
   ],
   "deck": [
    "dog",
    "meat",
    "dodge",
    "carrot",
    "proof",
    "works",
    "sponge",
    "short",
    "truck",
    "farm"
   ]
  },
  {
   "id": 90,
   "moves": 11,
   "categories": [
    {
     "name": "Sound words",
     "words": [
      "buzz",
      "thud",
      "splash",
      "sizzle",
      "bang",
      "whoosh",
      "hiss",
      "zap"
     ]
    },
    {
     "name": "___book",
     "words": [
      "log",
      "scrap",
      "sketch",
      "pass",
      "guide",
      "hand",
      "year",
      "note"
     ]
    },
    {
     "name": "Sun___",
     "words": [
      "light",
      "set",
      "burn",
      "day",
      "block",
      "flower",
      "glasses",
      "dial"
     ]
    },
    {
     "name": "Palindromes",
     "words": [
      "noon",
      "madam",
      "civic",
      "rotor",
      "stats",
      "racecar",
      "solos",
      "radar"
     ]
    }
   ],
   "columns": [
    [
     "stats",
     "scrap",
     "light"
    ],
    [
     "year",
     "dial",
     "flower"
    ],
    [
     "zap",
     "log",
     "day",
     "burn"
    ],
    [
     "sketch",
     "block",
     "rotor",
     "sizzle",
     "thud"
    ],
    [
     "civic",
     "splash"
    ],
    [
     "radar",
     "guide",
     "glasses",
     "buzz",
     "note"
    ]
   ],
   "deck": [
    "whoosh",
    "pass",
    "racecar",
    "solos",
    "hand",
    "hiss",
    "noon",
    "bang",
    "madam",
    "set"
   ]
  },
  {
   "id": 91,
   "moves": 11,
   "categories": [
    {
     "name": "Rodents",
     "words": [
      "rat",
      "marmot",
      "hamster",
      "mouse",
      "chipmunk",
      "lemming",
      "vole",
      "porcupine"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "beetle",
      "fly",
      "bee",
      "cricket",
      "flea",
      "mosquito",
      "wasp",
      "gnat"
     ]
    },
    {
     "name": "Sea animals",
     "words": [
      "dolphin",
      "crab",
      "eel",
      "lobster",
      "walrus",
      "shrimp",
      "squid",
      "shark"
     ]
    },
    {
     "name": "Reptiles",
     "words": [
      "chameleon",
      "gecko",
      "viper",
      "python",
      "tortoise",
      "crocodile",
      "iguana",
      "cobra"
     ]
    }
   ],
   "columns": [
    [
     "eel",
     "hamster",
     "lobster",
     "cricket"
    ],
    [
     "chipmunk",
     "python",
     "lemming"
    ],
    [
     "mosquito",
     "crocodile",
     "chameleon",
     "porcupine"
    ],
    [
     "gnat",
     "iguana",
     "bee",
     "shark",
     "mouse"
    ],
    [
     "viper",
     "tortoise",
     "fly"
    ],
    [
     "vole",
     "rat",
     "squid"
    ]
   ],
   "deck": [
    "beetle",
    "crab",
    "marmot",
    "walrus",
    "flea",
    "gecko",
    "wasp",
    "shrimp",
    "cobra",
    "dolphin"
   ]
  },
  {
   "id": 92,
   "moves": 11,
   "categories": [
    {
     "name": "Rooms",
     "words": [
      "bathroom",
      "pantry",
      "bedroom",
      "garage",
      "hallway",
      "cellar",
      "lounge",
      "porch"
     ]
    },
    {
     "name": "Bathroom items",
     "words": [
      "sponge",
      "comb",
      "faucet",
      "razor",
      "toilet",
      "towel",
      "bathtub",
      "shampoo"
     ]
    },
    {
     "name": "Appliances",
     "words": [
      "freezer",
      "blender",
      "fridge",
      "microwave",
      "mixer",
      "oven",
      "toaster",
      "juicer"
     ]
    },
    {
     "name": "Furniture",
     "words": [
      "dresser",
      "table",
      "bed",
      "sofa",
      "couch",
      "wardrobe",
      "chair",
      "shelf"
     ]
    }
   ],
   "columns": [
    [
     "comb",
     "dresser"
    ],
    [
     "toaster",
     "shelf",
     "blender",
     "oven"
    ],
    [
     "bedroom",
     "chair",
     "sponge",
     "couch"
    ],
    [
     "hallway",
     "pantry",
     "table",
     "fridge",
     "microwave"
    ],
    [
     "faucet",
     "bed",
     "bathroom"
    ],
    [
     "garage",
     "sofa",
     "toilet",
     "cellar"
    ]
   ],
   "deck": [
    "lounge",
    "porch",
    "juicer",
    "mixer",
    "bathtub",
    "freezer",
    "towel",
    "wardrobe",
    "shampoo",
    "razor"
   ]
  },
  {
   "id": 93,
   "moves": 11,
   "categories": [
    {
     "name": "Weather",
     "words": [
      "mist",
      "cloud",
      "thunder",
      "frost",
      "wind",
      "snow",
      "fog",
      "rain"
     ]
    },
    {
     "name": "Landforms",
     "words": [
      "mountain",
      "glacier",
      "forest",
      "island",
      "beach",
      "river",
      "valley",
      "cliff"
     ]
    },
    {
     "name": "Flowers",
     "words": [
      "aster",
      "orchid",
      "lily",
      "rose",
      "tulip",
      "peony",
      "pansy",
      "iris"
     ]
    },
    {
     "name": "Trees",
     "words": [
      "poplar",
      "pine",
      "yew",
      "birch",
      "willow",
      "spruce",
      "fir",
      "oak"
     ]
    }
   ],
   "columns": [
    [
     "lily",
     "pine",
     "forest",
     "cliff"
    ],
    [
     "thunder",
     "tulip",
     "orchid"
    ],
    [
     "yew",
     "poplar"
    ],
    [
     "iris",
     "birch",
     "valley",
     "cloud"
    ],
    [
     "river",
     "wind",
     "pansy",
     "rain",
     "rose"
    ],
    [
     "spruce",
     "frost",
     "peony",
     "island"
    ]
   ],
   "deck": [
    "oak",
    "glacier",
    "beach",
    "fog",
    "snow",
    "aster",
    "mountain",
    "willow",
    "mist",
    "fir"
   ]
  },
  {
   "id": 94,
   "moves": 11,
   "categories": [
    {
     "name": "Wild cats",
     "words": [
      "leopard",
      "cougar",
      "jaguar",
      "ocelot",
      "lynx",
      "lion",
      "bobcat",
      "tiger"
     ]
    },
    {
     "name": "Primates",
     "words": [
      "orangutan",
      "bonobo",
      "marmoset",
      "gibbon",
      "mandrill",
      "lemur",
      "chimp",
      "gorilla"
     ]
    },
    {
     "name": "Dog breeds",
     "words": [
      "husky",
      "labrador",
      "terrier",
      "dachshund",
      "poodle",
      "pug",
      "beagle",
      "bulldog"
     ]
    },
    {
     "name": "Farm animals",
     "words": [
      "rooster",
      "hen",
      "cow",
      "ox",
      "sheep",
      "donkey",
      "calf",
      "goat"
     ]
    }
   ],
   "columns": [
    [
     "jaguar",
     "labrador",
     "gorilla",
     "ox",
     "pug"
    ],
    [
     "lemur",
     "poodle",
     "bobcat"
    ],
    [
     "mandrill",
     "marmoset",
     "donkey"
    ],
    [
     "orangutan",
     "ocelot",
     "terrier",
     "leopard"
    ],
    [
     "bulldog",
     "gibbon",
     "cow"
    ],
    [
     "husky",
     "goat",
     "sheep",
     "cougar"
    ]
   ],
   "deck": [
    "dachshund",
    "hen",
    "chimp",
    "rooster",
    "lynx",
    "beagle",
    "calf",
    "lion",
    "tiger",
    "bonobo"
   ]
  },
  {
   "id": 95,
   "moves": 11,
   "categories": [
    {
     "name": "Sewing kit",
     "words": [
      "spool",
      "seam",
      "thread",
      "thimble",
      "stitch",
      "needle",
      "button",
      "bobbin"
     ]
    },
    {
     "name": "Hats",
     "words": [
      "bowler",
      "visor",
      "helmet",
      "beret",
      "fedora",
      "turban",
      "bonnet",
      "beanie"
     ]
    },
    {
     "name": "Footwear",
     "words": [
      "stiletto",
      "sandal",
      "loafer",
      "clog",
      "slipper",
      "moccasin",
      "sneaker",
      "wellies"
     ]
    },
    {
     "name": "Fabrics",
     "words": [
      "fleece",
      "denim",
      "cotton",
      "nylon",
      "velvet",
      "satin",
      "wool",
      "silk"
     ]
    }
   ],
   "columns": [
    [
     "loafer",
     "beret",
     "stiletto",
     "velvet",
     "beanie"
    ],
    [
     "wool",
     "thimble",
     "bonnet",
     "clog"
    ],
    [
     "moccasin",
     "wellies",
     "slipper"
    ],
    [
     "satin",
     "stitch",
     "needle",
     "helmet"
    ],
    [
     "sneaker",
     "turban",
     "fedora"
    ],
    [
     "sandal",
     "bobbin",
     "thread"
    ]
   ],
   "deck": [
    "fleece",
    "cotton",
    "spool",
    "nylon",
    "denim",
    "visor",
    "bowler",
    "button",
    "seam",
    "silk"
   ]
  },
  {
   "id": 96,
   "moves": 11,
   "categories": [
    {
     "name": "Herbs and spices",
     "words": [
      "parsley",
      "nutmeg",
      "basil",
      "sage",
      "oregano",
      "cinnamon",
      "paprika",
      "mint"
     ]
    },
    {
     "name": "Nuts",
     "words": [
      "chestnut",
      "pecan",
      "walnut",
      "cashew",
      "acorn",
      "almond",
      "macadamia",
      "pistachio"
     ]
    },
    {
     "name": "Fruits",
     "words": [
      "lime",
      "apple",
      "lemon",
      "mango",
      "banana",
      "melon",
      "plum",
      "kiwi"
     ]
    },
    {
     "name": "Vegetables",
     "words": [
      "spinach",
      "turnip",
      "radish",
      "onion",
      "broccoli",
      "cabbage",
      "carrot",
      "lettuce"
     ]
    }
   ],
   "columns": [
    [
     "paprika",
     "sage",
     "melon",
     "mint",
     "chestnut"
    ],
    [
     "cashew",
     "basil",
     "turnip",
     "onion"
    ],
    [
     "mango",
     "pistachio",
     "carrot",
     "walnut"
    ],
    [
     "radish",
     "kiwi",
     "macadamia",
     "lemon"
    ],
    [
     "spinach",
     "parsley"
    ],
    [
     "apple",
     "acorn",
     "oregano"
    ]
   ],
   "deck": [
    "broccoli",
    "banana",
    "lettuce",
    "plum",
    "cinnamon",
    "cabbage",
    "pecan",
    "nutmeg",
    "almond",
    "lime"
   ]
  },
  {
   "id": 97,
   "moves": 11,
   "categories": [
    {
     "name": "Birds",
     "words": [
      "parrot",
      "sparrow",
      "eagle",
      "swan",
      "owl",
      "hawk",
      "heron",
      "robin"
     ]
    },
    {
     "name": "Insects",
     "words": [
      "beetle",
      "ladybug",
      "flea",
      "bee",
      "termite",
      "cricket",
      "wasp",
      "moth"
     ]
    },
    {
     "name": "Made to fly",
     "words": [
      "airship",
      "drone",
      "frisbee",
      "rocket",
      "balloon",
      "blimp",
      "jet",
      "plane"
     ]
    },
    {
     "name": "In the night sky",
     "words": [
      "moon",
      "aurora",
      "meteor",
      "comet",
      "star",
      "planet",
      "galaxy",
      "nebula"
     ]
    }
   ],
   "columns": [
    [
     "cricket",
     "robin",
     "parrot",
     "rocket"
    ],
    [
     "balloon",
     "flea",
     "aurora",
     "swan"
    ],
    [
     "meteor",
     "planet",
     "airship"
    ],
    [
     "eagle",
     "bee",
     "galaxy",
     "wasp"
    ],
    [
     "star",
     "owl",
     "moth",
     "comet"
    ],
    [
     "hawk",
     "ladybug",
     "heron"
    ]
   ],
   "deck": [
    "sparrow",
    "blimp",
    "drone",
    "beetle",
    "moon",
    "jet",
    "plane",
    "termite",
    "frisbee",
    "nebula"
   ]
  },
  {
   "id": 98,
   "moves": 11,
   "categories": [
    {
     "name": "Workshop tools",
     "words": [
      "crowbar",
      "clamp",
      "hammer",
      "drill",
      "pliers",
      "mallet",
      "chisel",
      "wrench"
     ]
    },
    {
     "name": "Workplaces",
     "words": [
      "factory",
      "salon",
      "library",
      "bakery",
      "harbor",
      "studio",
      "clinic",
      "mine"
     ]
    },
    {
     "name": "Jobs",
     "words": [
      "lawyer",
      "pilot",
      "teacher",
      "baker",
      "chef",
      "painter",
      "farmer",
      "doctor"
     ]
    },
    {
     "name": "School supplies",
     "words": [
      "scissors",
      "folder",
      "chalk",
      "crayon",
      "glue",
      "stapler",
      "pencil",
      "marker"
     ]
    }
   ],
   "columns": [
    [
     "folder",
     "pliers",
     "painter"
    ],
    [
     "baker",
     "stapler"
    ],
    [
     "hammer",
     "clamp",
     "pilot"
    ],
    [
     "doctor",
     "crayon",
     "pencil",
     "drill",
     "clinic"
    ],
    [
     "marker",
     "library",
     "glue",
     "salon",
     "scissors"
    ],
    [
     "farmer",
     "chef",
     "teacher",
     "chalk"
    ]
   ],
   "deck": [
    "crowbar",
    "wrench",
    "bakery",
    "studio",
    "chisel",
    "mine",
    "lawyer",
    "mallet",
    "factory",
    "harbor"
   ]
  },
  {
   "id": 99,
   "moves": 11,
   "categories": [
    {
     "name": "Garden things",
     "words": [
      "rake",
      "hoe",
      "seeds",
      "trowel",
      "gnome",
      "shed",
      "mower",
      "hose"
     ]
    },
    {
     "name": "Kitchen tools",
     "words": [
      "ladle",
      "peeler",
      "whisk",
      "sieve",
      "tongs",
      "spatula",
      "grater",
      "pot"
     ]
    },
    {
     "name": "School supplies",
     "words": [
      "binder",
      "folder",
      "stapler",
      "eraser",
      "crayon",
      "chalk",
      "backpack",
      "notebook"
     ]
    },
    {
     "name": "Sewing kit",
     "words": [
      "seam",
      "thread",
      "spool",
      "zipper",
      "thimble",
      "button",
      "bobbin",
      "stitch"
     ]
    }
   ],
   "columns": [
    [
     "tongs",
     "chalk"
    ],
    [
     "thimble",
     "folder",
     "pot",
     "button"
    ],
    [
     "thread",
     "notebook",
     "mower",
     "hose",
     "grater"
    ],
    [
     "ladle",
     "eraser",
     "seam",
     "rake"
    ],
    [
     "whisk",
     "spatula",
     "binder"
    ],
    [
     "gnome",
     "sieve",
     "stitch",
     "shed"
    ]
   ],
   "deck": [
    "hoe",
    "zipper",
    "seeds",
    "stapler",
    "bobbin",
    "trowel",
    "peeler",
    "crayon",
    "spool",
    "backpack"
   ]
  },
  {
   "id": 100,
   "moves": 11,
   "categories": [
    {
     "name": "Currencies",
     "words": [
      "peso",
      "dinar",
      "won",
      "yuan",
      "yen",
      "rupee",
      "euro",
      "franc"
     ]
    },
    {
     "name": "US states",
     "words": [
      "montana",
      "idaho",
      "texas",
      "ohio",
      "nevada",
      "kansas",
      "utah",
      "oregon"
     ]
    },
    {
     "name": "Rivers",
     "words": [
      "rhine",
      "ganges",
      "yukon",
      "thames",
      "danube",
      "amazon",
      "nile",
      "tigris"
     ]
    },
    {
     "name": "Countries",
     "words": [
      "mexico",
      "kenya",
      "egypt",
      "spain",
      "brazil",
      "norway",
      "india",
      "canada"
     ]
    }
   ],
   "columns": [
    [
     "amazon",
     "kansas",
     "utah",
     "nile"
    ],
    [
     "spain",
     "dinar",
     "peso",
     "montana"
    ],
    [
     "franc",
     "yen",
     "norway",
     "texas"
    ],
    [
     "nevada",
     "yuan",
     "egypt",
     "rupee"
    ],
    [
     "tigris",
     "idaho",
     "won"
    ],
    [
     "brazil",
     "oregon",
     "rhine"
    ]
   ],
   "deck": [
    "danube",
    "thames",
    "mexico",
    "kenya",
    "india",
    "yukon",
    "canada",
    "ohio",
    "ganges",
    "euro"
   ]
  }
 ]
};
