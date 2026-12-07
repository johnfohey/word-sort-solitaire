// Word bank for Word Sort Solitaire.
// Each category: id, display name, tier (1 easy, 2 medium, 3 tricky), theme,
// words (used on cards) and near (words that could be confused with this
// category; a level never uses a word that is in another chosen category's
// words or near list, so every card has exactly one right group).
// Keep words at 9 letters or fewer so they stay big on a phone.

const C = (id, name, tier, theme, words, near = '', more = '') => ({
  id, name, tier, theme,
  words: words.trim().split(/\s+/),
  near: (near + ' ' + more).trim() ? (near + ' ' + more).trim().split(/\s+/) : [],
});

export const CATEGORIES = [
  // ---------- Tier 1: everyday groups ----------
  C('fruits', 'Fruits', 1, 'food', 'apple banana cherry grape lemon mango peach pear plum kiwi melon lime papaya', 'orange tomato olive date fig'),
  C('colors', 'Colors', 1, 'colors', 'red blue green yellow purple pink brown black white gray orange violet', 'lime plum peach lemon cherry olive navy teal gold silver rose coral amber mustard mocha cream', 'rust ruby emerald jade sapphire pearl copper bronze chestnut neon'),
  C('farm', 'Farm animals', 1, 'animals', 'cow pig horse sheep goat hen duck donkey rooster goose ox calf', 'turkey llama lamb chick piglet foal kid'),
  C('veg', 'Vegetables', 1, 'food', 'carrot potato onion celery spinach pea cabbage lettuce broccoli radish turnip leek', 'tomato pumpkin corn bean pepper garlic'),
  C('body', 'Body parts', 1, 'body', 'arm leg knee elbow nose ear chin ankle wrist thumb neck toe', 'eye foot hand jaw skull rib spine hip lip back palm heel', 'temple'),
  C('clothes', 'Clothing', 1, 'clothes', 'shirt skirt sock coat scarf glove dress jacket sweater vest apron hoodie', 'hat boot cap belt tie shoe'),
  C('weather', 'Weather', 1, 'nature', 'rain snow wind fog hail sleet thunder storm cloud frost drizzle mist', 'sun rainbow ice'),
  C('kitchen', 'Kitchen tools', 1, 'home', 'whisk ladle spatula grater tongs peeler sieve kettle pan pot colander skillet', 'fork spoon knife oven toaster blender mixer juicer', 'cup mug bowl'),
  C('shapes', 'Shapes', 1, 'math', 'circle square oval triangle diamond hexagon pentagon cube sphere cone cylinder octagon', 'star heart arrow ring'),
  C('numbers', 'Number words', 1, 'math', 'three seven eleven twelve nine four five six ten twenty forty ninety', 'one two eight hundred'),
  C('sports', 'Sports', 1, 'sport', 'soccer tennis golf hockey rugby boxing rowing skiing judo archery cycling surfing', 'cricket polo karate'),
  C('insects', 'Insects', 1, 'animals', 'ant bee beetle moth wasp fly flea cricket termite ladybug gnat mosquito', 'spider butterfly'),
  C('birds', 'Birds', 1, 'animals', 'robin eagle owl crow sparrow parrot swan hawk pigeon finch heron wren', 'duck hen goose turkey penguin swift rooster chick flamingo seagull', 'bird rook kiwi'),
  C('furniture', 'Furniture', 1, 'home', 'chair table sofa bed desk stool bench shelf dresser couch wardrobe cabinet', 'lamp rug'),
  C('drinks', 'Drinks', 1, 'food', 'tea coffee milk juice soda water cocoa lemonade smoothie cider milkshake', 'latte mocha espresso chai', 'java tea'),
  C('tools', 'Workshop tools', 1, 'home', 'hammer saw drill wrench pliers chisel sander clamp mallet crowbar', 'screw nail level ruler file shovel rake'),
  C('vehicles', 'Vehicles', 1, 'travel', 'car bus truck van train tram bike taxi scooter tractor ship plane', 'boat rocket', 'kayak racecar'),
  C('ocean', 'Sea animals', 1, 'animals', 'whale shark dolphin octopus squid crab seal lobster starfish shrimp eel walrus', 'fish clam oyster jellyfish'),
  C('instruments', 'Instruments', 1, 'music', 'piano guitar violin drum flute harp trumpet cello banjo tuba oboe ukulele', 'organ horn'),
  C('rooms', 'Rooms', 1, 'home', 'kitchen bedroom attic garage hallway cellar pantry bathroom porch lounge', 'study den office'),
  C('flowers', 'Flowers', 1, 'nature', 'rose tulip daisy lily orchid poppy iris lotus peony pansy aster daffodil', 'violet jasmine', 'flower'),
  C('trees', 'Trees', 1, 'nature', 'oak pine maple birch willow cedar elm spruce beech fir yew poplar', 'ash palm cherry apple'),
  C('breakfast', 'Breakfast foods', 1, 'food', 'toast cereal pancake waffle bacon egg oatmeal bagel yogurt porridge granola omelet', 'muffin croissant'),
  C('desserts', 'Desserts', 1, 'food', 'cake pie cookie pudding brownie tart fudge sundae custard mousse trifle donut', 'muffin cupcake', 'jelly'),
  C('school', 'School supplies', 1, 'school', 'pencil eraser crayon glue notebook marker stapler binder folder chalk scissors backpack', 'ruler pen'),
  C('jobs', 'Jobs', 1, 'people', 'doctor nurse chef pilot farmer teacher baker dentist plumber judge lawyer painter', 'artist actor', 'cook bishop'),
  C('zoo', 'Zoo animals', 1, 'animals', 'zebra giraffe hippo rhino elephant panda camel kangaroo koala gorilla', 'lion tiger penguin flamingo'),
  C('time', 'Units of time', 1, 'math', 'second minute hour day week month year decade century', 'moment', 'noon'),
  C('toys', 'Toys', 1, 'home', 'doll kite ball puzzle robot blocks marbles teddy puppet rattle', 'train top'),
  C('bathroom', 'Bathroom items', 1, 'home', 'soap towel sponge shampoo razor comb mirror faucet bathtub toilet', 'brush'),
  C('landforms', 'Landforms', 1, 'nature', 'mountain valley river desert canyon island lake forest beach cliff glacier swamp', 'delta hill meadow', 'crater'),
  C('babies', 'Baby animals', 1, 'animals', 'puppy kitten foal lamb cub chick piglet fawn joey duckling tadpole', 'calf kid'),
  C('feelings', 'Feelings', 1, 'people', 'happy sad angry scared calm proud bored nervous jealous lonely grumpy cheerful', 'excited'),
  C('months', 'Months', 1, 'time', 'january february march april june july august october november december', 'may'),

  // ---------- Tier 2: more to know ----------
  C('cooking', 'Ways to cook', 2, 'food', 'bake boil fry roast steam stew poach saute simmer broil', 'toast grill smoke'),
  C('spices', 'Herbs and spices', 2, 'food', 'basil mint thyme sage ginger cumin paprika nutmeg cinnamon oregano dill parsley', 'pepper clove'),
  C('cheese', 'Cheeses', 2, 'food', 'cheddar brie feta gouda parmesan ricotta camembert edam gruyere stilton halloumi', 'swiss'),
  C('dogs', 'Dog breeds', 2, 'animals', 'poodle beagle pug collie terrier husky corgi dalmatian labrador bulldog greyhound dachshund', 'boxer'),
  C('gems', 'Gemstones', 2, 'science', 'ruby emerald sapphire pearl opal topaz amethyst garnet jade onyx', 'diamond amber'),
  C('money', 'Currencies', 2, 'places', 'dollar euro yen peso rupee franc yuan won dinar rand', 'pound'),
  C('countries', 'Countries', 2, 'places', 'france japan brazil egypt kenya india mexico canada peru spain norway greece', 'turkey chile georgia china jordan'),
  C('capitals', 'Capital cities', 2, 'places', 'paris london rome tokyo cairo madrid berlin oslo lima athens dublin vienna', 'moscow'),
  C('states', 'US states', 2, 'places', 'texas ohio utah maine iowa nevada oregon alaska idaho kansas florida montana', 'georgia washington'),
  C('dances', 'Dances', 2, 'music', 'tango waltz ballet polka samba rumba foxtrot disco jive hula flamenco', 'salsa swing'),
  C('sauces', 'Sauces', 2, 'food', 'ketchup mayo salsa pesto gravy relish chutney aioli tahini hummus', 'mustard'),
  C('games', 'Table games', 2, 'games', 'chess checkers poker bingo rummy dominoes mahjong cribbage scrabble', 'bridge go hearts'),
  C('buildings', 'Buildings', 2, 'places', 'castle palace temple church barn cabin cottage tower igloo hut', 'bridge'),
  C('fabrics', 'Fabrics', 2, 'clothes', 'cotton silk wool denim linen velvet satin nylon tweed fleece suede', 'leather lace'),
  C('hats', 'Hats', 2, 'clothes', 'beret fedora beanie helmet bonnet sombrero bowler visor turban stetson', 'cap crown hat'),
  C('shoes', 'Footwear', 2, 'clothes', 'sandal sneaker slipper loafer clog moccasin stiletto wellies', 'boot heel', 'sock'),
  C('computer', 'Computer parts', 2, 'tech', 'mouse keyboard monitor cable laptop printer modem router webcam speaker', 'chip screen'),
  C('rodents', 'Rodents', 2, 'animals', 'mouse rat hamster gerbil squirrel beaver chipmunk vole marmot lemming capybara porcupine', 'mole shrew'),
  C('reptiles', 'Reptiles', 2, 'animals', 'python cobra viper lizard gecko iguana turtle tortoise crocodile alligator chameleon', 'frog toad newt', 'monitor'),
  C('sky', 'In the night sky', 2, 'science', 'moon comet meteor aurora galaxy nebula star planet', 'sun cloud rainbow'),
  C('greek', 'Greek letters', 2, 'school', 'alpha beta gamma omega sigma theta lambda kappa epsilon zeta iota', 'delta'),
  C('units', 'Units of measure', 2, 'math', 'inch mile meter gram ounce liter acre ton pint gallon', 'foot pound yard', 'degree scale'),
  C('pasta', 'Pasta', 2, 'food', 'penne fusilli ravioli lasagna macaroni rigatoni linguine orzo gnocchi ziti farfalle spaghetti', ''),
  C('breads', 'Breads', 2, 'food', 'baguette rye pita naan brioche focaccia ciabatta sourdough tortilla', 'bagel toast muffin roll bun'),
  C('nuts', 'Nuts', 2, 'food', 'almond walnut pecan cashew peanut hazelnut pistachio acorn chestnut macadamia', 'coconut'),
  C('zodiac', 'Star signs', 2, 'science', 'aries taurus gemini leo virgo libra scorpio pisces aquarius capricorn', 'cancer'),
  C('beach', 'At the beach', 2, 'travel', 'sand shell wave bucket seagull pier dune tide sunscreen surfboard', 'towel umbrella', 'beach'),
  C('party', 'Party things', 2, 'home', 'balloon candle confetti pinata streamer ribbon banner invite present', 'cake hat gift'),
  C('circus', 'Circus', 2, 'people', 'clown juggler acrobat trapeze unicycle stilts magician', 'tent lion'),
  C('fantasy', 'Fairy tale', 2, 'story', 'dragon wizard witch giant troll fairy unicorn goblin ogre potion wand', 'castle knight'),
  C('pirates', 'Pirate things', 2, 'story', 'treasure anchor cannon plank hook flag eyepatch cutlass galleon', 'parrot compass ship island map', 'sword'),
  C('appliances', 'Appliances', 2, 'home', 'oven fridge toaster blender mixer freezer microwave juicer', 'kettle stove grill', 'iron'),
  C('elements', 'Gases', 2, 'science', 'oxygen helium neon argon nitrogen hydrogen chlorine radon', 'carbon'),
  C('sewing', 'Sewing kit', 2, 'home', 'needle thread thimble button zipper bobbin seam stitch spool', 'pin', 'ribbon'),
  C('wildcats', 'Wild cats', 2, 'animals', 'lion tiger leopard cheetah jaguar lynx cougar panther ocelot bobcat', 'puma'),
  C('exercise', 'Exercises', 2, 'sport', 'squat lunge pushup situp burpee crunch deadlift jog stretch', 'plank row curl'),
  C('sounds', 'Sound words', 2, 'words', 'buzz bang boom crash hiss sizzle splash thud whoosh zap click', 'pop', 'knock'),
  C('theater', 'Theater', 2, 'people', 'stage curtain script actor usher costume encore scene', 'ticket prop'),
  C('airport', 'Airport', 2, 'travel', 'gate runway luggage passport terminal customs baggage visa', 'ticket pilot tower'),
  C('grains', 'Grains', 2, 'food', 'rice wheat oats barley quinoa millet spelt sorghum bulgur couscous', 'rye corn'),
  C('metals', 'Metals', 2, 'science', 'gold silver copper iron tin zinc lead nickel cobalt platinum', 'mercury bronze steel brass'),
  C('camping', 'Camping gear', 2, 'travel', 'tent lantern compass canteen hatchet tarp rope matches cooler', 'stove backpack'),
  C('garden', 'Garden things', 2, 'home', 'rake hose trowel hoe shears seeds compost mower shed gnome', 'shovel fence'),
  C('planets', 'Planets', 2, 'science', 'mercury venus earth mars jupiter saturn uranus neptune', 'pluto', 'planet'),

  C('flyers', 'Made to fly', 2, 'sky', 'kite plane jet drone glider blimp rocket balloon frisbee airship parachute zeppelin', 'helicopter bird'),
  C('workplaces', 'Workplaces', 2, 'work', 'office factory hospital bakery studio library salon clinic harbor mine lab gym', 'kitchen garage farm school court theater store'),

  // ---------- Tier 3: tricky groups ----------
  C('ball', '___ball', 3, 'words', 'foot basket base hand snow dodge volley eye meat fire pin gum', ''),
  C('fire', 'Fire___', 3, 'words', 'place works truck alarm cracker side proof pit wood fly arm', ''),
  C('fish', '___fish', 3, 'words', 'gold cat sword star jelly sun shell monk lion angel dog', ''),
  C('cake', '___cake', 3, 'words', 'cup pan cheese sponge fruit carrot short fish rice crab pound coffee', ''),
  C('house', '___house', 3, 'words', 'light green dog farm tree glass ware boat play bird court club', ''),
  C('sun', 'Sun___', 3, 'words', 'flower rise set shine glasses burn dial light day beam block screen', ''),
  C('rain', 'Rain___', 3, 'words', 'bow coat drop fall forest storm water check', ''),
  C('book', '___book', 3, 'words', 'note cook hand scrap text year pass guide story sketch log', ''),
  C('silentk', 'Silent K words', 3, 'words', 'knee knife knot knight knock know knit kneel knob knack knuckle', ''),
  C('palindromes', 'Palindromes', 3, 'words', 'level radar civic kayak rotor refer madam noon racecar stats tenet solos', ''),
  C('code', 'Coding languages', 3, 'tech', 'python java ruby swift rust kotlin scala haskell cobol pascal perl', ''),
  C('gods', 'Greek gods', 3, 'story', 'zeus hera apollo athena ares hermes poseidon hades artemis demeter', ''),
  C('chess', 'Chess words', 3, 'games', 'king queen rook bishop knight pawn gambit check', 'castle'),
  C('bones', 'Bones', 3, 'body', 'skull rib spine femur tibia pelvis jaw ulna sternum patella clavicle', 'radius'),
  C('geometry', 'Geometry words', 3, 'math', 'radius angle vertex arc tangent area volume axis diameter degree', 'chord'),
  C('musicterms', 'Music words', 3, 'music', 'tempo chord rhythm melody harmony octave scale note beat pitch', 'rest key'),
  C('rivers', 'Rivers', 3, 'places', 'nile amazon thames danube rhine ganges volga seine mekong tigris yukon', 'congo', 'river'),
  C('painters', 'Painters', 3, 'people', 'monet picasso dali renoir matisse degas vermeer goya klimt cezanne', '', 'painter'),
  C('composers', 'Composers', 3, 'music', 'bach mozart chopin handel haydn verdi liszt brahms vivaldi wagner', ''),
  C('primates', 'Primates', 3, 'animals', 'gorilla chimp baboon lemur gibbon orangutan marmoset mandrill bonobo', ''),
  C('coffee', 'Coffee orders', 3, 'food', 'latte mocha espresso cortado affogato americano lungo frappe macchiato', 'cappuccino', 'java coffee'),
  C('tea', 'Kinds of tea', 3, 'food', 'oolong chai matcha sencha rooibos jasmine herbal chamomile assam', 'green black mint'),
  C('space', 'Space travel', 3, 'science', 'rocket orbit launch capsule shuttle crater rover lander booster', 'comet moon', 'apollo gemini'),
];

// ---------- Added for levels 101-250 (not used by levels 1-100) ----------
export const MORE_CATEGORIES = [
  // water
  C('boats', 'Boats', 2, 'water', 'canoe yacht ferry raft barge tugboat dinghy gondola schooner trawler sailboat', 'surfboard kayak ship'),
  C('freshwater', 'Freshwater fish', 2, 'water', 'trout carp pike perch bass minnow walleye guppy bluegill crappie tilapia sturgeon', 'catfish goldfish salmon eel'),
  // wild and ranch
  C('forest', 'Forest animals', 2, 'animals', 'deer moose elk fox badger hedgehog otter raccoon skunk bear wolf weasel', 'beaver squirrel chipmunk vole mole porcupine lynx bobcat cougar owl'),
  C('horses', 'Riding and horse care', 2, 'animals', 'saddle bridle stirrup halter reins gallop canter trot mane hoof horseshoe', 'horse donkey foal pony mare stallion colt filly'),
  // household
  C('cleaning', 'Cleaning tools', 2, 'home', 'mop broom duster vacuum scrubber dustpan squeegee rag plunger', 'sponge bucket brush towel'),
  C('bedding', 'Bedding', 2, 'home', 'pillow blanket quilt duvet mattress comforter bolster headboard sheet throw', 'bed cushion'),
  C('containers', 'Containers', 2, 'home', 'jar crate barrel bottle carton pail chest vase urn tub sack canister', 'bucket basket tin box bowl cup drawer'),
  C('lights', 'Light sources', 2, 'home', 'lamp torch bulb beacon laser candle lantern spotlight sconce flare', ''),
  // world food and sweets
  C('mexican', 'Mexican food', 2, 'food', 'taco burrito tamale nachos enchilada fajita churro tostada guacamole', 'salsa tortilla chili'),
  C('italian', 'Italian dishes', 2, 'food', 'pizza risotto calzone tiramisu gelato polenta cannoli panini carbonara', 'lasagna focaccia ciabatta parmesan ricotta pesto'),
  C('japanese', 'Japanese food', 2, 'food', 'sushi tempura udon sashimi teriyaki edamame mochi gyoza bento wasabi', 'ramen miso'),
  C('soups', 'Soups', 2, 'food', 'chowder bisque gumbo borscht gazpacho broth goulash consomme laksa pho chili', 'ramen miso udon stew'),
  C('candy', 'Candy', 2, 'food', 'toffee caramel lollipop gumdrop licorice nougat praline brittle jellybean taffy marzipan', 'fudge truffle'),
  // places
  C('italiancities', 'Italian cities', 3, 'places', 'venice milan florence naples turin verona genoa pisa siena bologna palermo', 'rome capri sicily sardinia'),
  C('islands', 'Islands', 3, 'places', 'bali crete sicily tahiti ibiza corfu capri maui oahu sardinia majorca tasmania', 'japan cuba malta ireland hawaii'),
  C('mountains', 'Mountains', 3, 'places', 'everest fuji denali etna elbrus vesuvius rainier whitney ararat aconcagua', 'kenya olympus'),
  C('deserts', 'Deserts', 3, 'places', 'sahara gobi mojave kalahari atacama sonoran namib thar arabian patagonia', ''),
  // studio
  C('shades', 'Shades of color', 2, 'colors', 'crimson scarlet maroon navy teal olive beige ivory coral indigo magenta turquoise lilac mauve', 'pastel charcoal'),
  C('artsupply', 'Art supplies', 2, 'colors', 'brush easel canvas palette pastel charcoal clay ink stencil', 'crayon pencil chalk needle'),
  // sport
  C('sportsgear', 'Sports gear', 2, 'sport', 'racket bat puck paddle skates cleats goggles mitt jersey whistle', 'helmet glove ball net shuttle javelin discus hurdles'),
  C('track', 'Track and field', 2, 'sport', 'hurdles sprint javelin discus relay marathon decathlon triathlon shotput', 'jog hammer'),
  C('martial', 'Martial arts', 2, 'sport', 'karate aikido jujitsu kendo sumo kungfu capoeira taekwondo', 'judo boxing fencing'),
  // anatomy
  C('organs', 'Organs', 3, 'body', 'lung liver kidney brain stomach spleen bladder pancreas colon appendix', 'heart skin'),
  C('muscles', 'Muscles', 3, 'body', 'bicep tricep hamstring glute deltoid oblique pectoral trapezius', 'calf abs'),
  // tech and lab
  C('internet', 'Internet words', 3, 'tech', 'email browser website password download pixel emoji spam inbox upload hashtag', 'router modem webcam cable alpha beta server cookie cloud'),
  C('labgear', 'Lab gear', 3, 'science', 'beaker flask pipette burette petri magnet prism goggles funnel crucible', 'tongs scale'),
  C('rocks', 'Rocks', 3, 'science', 'granite marble basalt slate shale flint limestone pumice sandstone gneiss', 'quartz obsidian jade onyx chalk'),
  C('plants', 'Green plants', 2, 'nature', 'cactus fern moss ivy bamboo clover reed vine shrub algae kelp nettle', ''),
  // people
  C('family', 'Family members', 1, 'people', 'aunt uncle cousin niece nephew sister brother mother father grandma grandpa', ''),
  C('royalty', 'Royal titles', 2, 'people', 'prince princess duke duchess baron earl count emperor czar sultan pharaoh', 'king queen knight'),
  C('ranks', 'Military ranks', 3, 'people', 'general colonel major captain sergeant private admiral corporal commander', 'marshal'),
  // music
  C('genres', 'Music genres', 2, 'music', 'jazz blues rock reggae punk soul funk folk techno gospel grunge rap', 'pop disco opera metal country tango waltz polka samba rumba flamenco salsa swing'),
  // word play
  C('man', '___man', 3, 'words', 'snow mail post sales space chair police fisher door sand straw gentle', 'ice front switch dust sound'),
  C('box', '___box', 3, 'words', 'lunch juke sand tool shoe match ice sound gear jack chatter post', 'mail police'),
  C('board', '___board', 3, 'words', 'key card skate surf snow black chalk dash clip bill cup switch score head side', 'sound tail sand ship'),
  C('light', '___light', 3, 'words', 'moon sun star flash spot high head flood tail candle lime day street', 'black side dash'),
  C('water', 'Water___', 3, 'words', 'fall melon proof color mark front bed lily park slide shed cress', ''),
  C('star', 'Star___', 3, 'words', 'dust ship fruit gazer struck burst ling let fish', ''),
  C('silentw', 'Silent W words', 3, 'words', 'wrap wreck write wrong wreath wrinkle answer sword wrestle wriggle wrath', 'wrist wren wrench'),
  C('silentb', 'Silent B words', 3, 'words', 'climb crumb debt doubt bomb numb tomb limb subtle plumb', 'lamb thumb comb plumber'),
];

// More words that could be confused with a group once close groups share a level.
const MORE_NEAR = {
  veg: 'ginger peanut', desserts: 'waffle pancake milkshake smoothie affogato cocoa', breakfast: 'donut',
  zoo: 'leopard cheetah jaguar panther cougar lynx chimp baboon lemur', birds: 'kite', furniture: 'mirror',
  sewing: 'scissors shears', capitals: 'mexico', theater: 'ballet opera', house: 'fire coffee', cake: 'angel',
  ball: 'cheese fish rice', book: 'check', jobs: 'cook', fish: 'pan',
};
// Added with levels 101-250, for pairings with the new groups.
Object.entries({
  ocean: 'eel', babies: 'colt filly pony', farm: 'pony mare stallion colt filly', star: 'star', box: 'switch', furniture: 'headboard mattress chest', bathroom: 'tub plunger', appliances: 'vacuum',
  desserts: 'toffee caramel praline nougat marzipan', sauces: 'guacamole teriyaki wasabi miso', gems: 'quartz obsidian',
  fabrics: 'canvas', exercise: 'sprint', computer: 'server', jobs: 'captain marshal', ranks: '',
}).forEach(([id, words]) => { MORE_NEAR[id] = ((MORE_NEAR[id] || '') + ' ' + words).trim(); });
for (const c of [...CATEGORIES, ...MORE_CATEGORIES]) if (MORE_NEAR[c.id]) c.near.push(...MORE_NEAR[c.id].split(' ').filter(Boolean));

export const ALL_CATEGORIES = [...CATEGORIES, ...MORE_CATEGORIES];

// Groups that sit near each other. From level 20 on, a level takes all 4 groups from one
// cluster, so cards look like they could go in more than one pile. level: the band that
// first uses it (1 = from level 20, 2 = from level 45, 3 = from level 75).
export const CLUSTERS = [
  { id: 'produce', level: 1, cats: ['fruits', 'veg', 'nuts', 'grains', 'spices', 'breads'] },
  { id: 'critters', level: 1, cats: ['birds', 'insects', 'ocean', 'reptiles', 'rodents'] },
  { id: 'home', level: 1, cats: ['kitchen', 'appliances', 'furniture', 'bathroom', 'rooms'] },
  { id: 'outdoors', level: 1, cats: ['landforms', 'weather', 'trees', 'flowers', 'sky'] },
  { id: 'animals', level: 1, cats: ['farm', 'babies', 'wildcats', 'primates', 'dogs', 'rodents'] },
  { id: 'wear', level: 1, cats: ['hats', 'shoes', 'fabrics', 'sewing'] },
  { id: 'flying', level: 2, cats: ['birds', 'insects', 'flyers', 'sky', 'weather'] },
  { id: 'work', level: 2, cats: ['jobs', 'workplaces', 'tools', 'school'] },
  { id: 'workshop', level: 2, cats: ['tools', 'garden', 'sewing', 'kitchen', 'school'] },
  { id: 'kitchen', level: 2, cats: ['desserts', 'breakfast', 'cheese', 'pasta', 'sauces', 'breads'] },
  { id: 'cafe', level: 2, cats: ['drinks', 'coffee', 'tea', 'desserts'] },
  { id: 'places', level: 2, cats: ['countries', 'capitals', 'states', 'rivers', 'money'] },
  { id: 'arts', level: 2, cats: ['instruments', 'dances', 'composers', 'musicterms', 'painters', 'theater'] },
  { id: 'science', level: 2, cats: ['planets', 'metals', 'gems', 'elements', 'space', 'sky'] },
  { id: 'compounds', level: 3, cats: ['ball', 'fire', 'fish', 'cake', 'house'] },
  { id: 'wordplay', level: 3, cats: ['sun', 'rain', 'book', 'silentk', 'palindromes', 'sounds'] },
];

// More families for levels 101-250. Levels 101-250 can use every cluster above and these.
export const MORE_CLUSTERS = [
  { id: 'water', level: 3, cats: ['ocean', 'boats', 'freshwater', 'beach'] },
  { id: 'wild', level: 3, cats: ['forest', 'wildcats', 'primates', 'reptiles', 'freshwater'] },
  { id: 'ranch', level: 3, cats: ['horses', 'farm', 'dogs', 'forest'] },
  { id: 'household', level: 3, cats: ['cleaning', 'bedding', 'containers', 'furniture', 'bathroom', 'lights'] },
  { id: 'worldfood', level: 3, cats: ['mexican', 'italian', 'japanese', 'soups', 'sauces', 'breads'] },
  { id: 'sweets', level: 3, cats: ['candy', 'desserts', 'drinks', 'coffee', 'tea'] },
  { id: 'geo', level: 3, cats: ['mountains', 'deserts', 'rivers', 'islands', 'italiancities'] },
  { id: 'studio', level: 3, cats: ['shades', 'painters', 'artsupply', 'fabrics', 'sewing'] },
  { id: 'sport', level: 3, cats: ['sportsgear', 'track', 'martial', 'exercise'] },
  { id: 'anatomy', level: 3, cats: ['bones', 'organs', 'muscles', 'exercise'] },
  { id: 'tech', level: 3, cats: ['computer', 'code', 'internet', 'greek'] },
  { id: 'lab', level: 3, cats: ['labgear', 'elements', 'metals', 'rocks', 'gems'] },
  { id: 'people', level: 3, cats: ['family', 'royalty', 'ranks', 'jobs'] },
  { id: 'music', level: 3, cats: ['genres', 'instruments', 'composers', 'musicterms'] },
  { id: 'outdoors2', level: 3, cats: ['plants', 'rocks', 'landforms', 'weather', 'sky'] },
  { id: 'compounds2', level: 3, cats: ['man', 'box', 'board', 'light', 'water', 'star'] },
  { id: 'silent', level: 3, cats: ['silentk', 'silentw', 'silentb', 'palindromes', 'sounds'] },
];
