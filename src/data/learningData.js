/**
 * Curated toddler-friendly learning data for edu-help.
 * All content is local and offline-ready with zero external dependencies.
 */

export const LETTERS = [
  { letter: "A", word: "Apple", color: "#E65F5C", bg: "#FFEAE9", icon: "apple" },
  { letter: "B", word: "Ball", color: "#3B82C4", bg: "#E7F2FD", icon: "ball" },
  { letter: "C", word: "Cat", color: "#E08E2B", bg: "#FFF2DF", icon: "cat" },
  { letter: "D", word: "Duck", color: "#D9A404", bg: "#FFF8D8", icon: "duck" },
  { letter: "E", word: "Elephant", color: "#6E7DAB", bg: "#ECEFF8", icon: "elephant" },
  { letter: "F", word: "Fish", color: "#2A9D8F", bg: "#E2F6F3", icon: "fish" },
  { letter: "G", word: "Grapes", color: "#8B5CF6", bg: "#F1EBFE", icon: "grapes" },
  { letter: "H", word: "Hat", color: "#D95D39", bg: "#FDECE6", icon: "hat" },
  { letter: "I", word: "Ice Cream", color: "#EC6B99", bg: "#FDEBF2", icon: "icecream" },
  { letter: "J", word: "Juice", color: "#E79215", bg: "#FFF2DC", icon: "juice" },
  { letter: "K", word: "Kite", color: "#3B9AE1", bg: "#E6F4FE", icon: "kite" },
  { letter: "L", word: "Lion", color: "#D48A18", bg: "#FDF2DC", icon: "lion" },
  { letter: "M", word: "Moon", color: "#5C6BC0", bg: "#EBEEF9", icon: "moon" },
  { letter: "N", word: "Nest", color: "#8D6E63", bg: "#F3ECE9", icon: "nest" },
  { letter: "O", word: "Orange", color: "#EB7B26", bg: "#FFF0E3", icon: "orange" },
  { letter: "P", word: "Pig", color: "#E87A90", bg: "#FDECEF", icon: "pig" },
  { letter: "Q", word: "Queen", color: "#9B5DE5", bg: "#F3EAFC", icon: "queen" },
  { letter: "R", word: "Rainbow", color: "#E65F5C", bg: "#FFEBEA", icon: "rainbow" },
  { letter: "S", word: "Sun", color: "#E59F00", bg: "#FFF6D6", icon: "sun" },
  { letter: "T", word: "Tree", color: "#3E9C67", bg: "#E6F6EC", icon: "tree" },
  { letter: "U", word: "Umbrella", color: "#4A90D9", bg: "#E9F3FC", icon: "umbrella" },
  { letter: "V", word: "Van", color: "#3F9B8B", bg: "#E5F5F2", icon: "van" },
  { letter: "W", word: "Whale", color: "#3978B8", bg: "#E6F0FA", icon: "whale" },
  { letter: "X", word: "Xylophone", color: "#D96B43", bg: "#FDEEE8", icon: "xylophone" },
  { letter: "Y", word: "Yarn", color: "#D95F87", bg: "#FDEBF1", icon: "yarn" },
  { letter: "Z", word: "Zebra", color: "#4B5563", bg: "#EFF1F4", icon: "zebra" }
];

export const NUMBERS = [
  { value: 1, word: "One", singular: "sun", plural: "suns", color: "#E59F00", bg: "#FFF7DB", item: "sun" },
  { value: 2, word: "Two", singular: "duck", plural: "ducks", color: "#3B82C4", bg: "#E8F3FD", item: "duck" },
  { value: 3, word: "Three", singular: "star", plural: "stars", color: "#D98A00", bg: "#FFF3D6", item: "star" },
  { value: 4, word: "Four", singular: "apple", plural: "apples", color: "#E05A56", bg: "#FFEBE9", item: "apple" },
  { value: 5, word: "Five", singular: "fish", plural: "fish", color: "#2A9D8F", bg: "#E3F6F3", item: "fish" },
  { value: 6, word: "Six", singular: "balloon", plural: "balloons", color: "#8B5CF6", bg: "#F2ECFE", item: "balloon" },
  { value: 7, word: "Seven", singular: "flower", plural: "flowers", color: "#E06390", bg: "#FDECF2", item: "flower" },
  { value: 8, word: "Eight", singular: "leaf", plural: "leaves", color: "#3E9C67", bg: "#E7F6ED", item: "leaf" },
  { value: 9, word: "Nine", singular: "heart", plural: "hearts", color: "#E05B78", bg: "#FDEBEF", item: "heart" },
  { value: 10, word: "Ten", singular: "block", plural: "blocks", color: "#4A7EC7", bg: "#E9F1FC", item: "block" }
];

export const SHAPES = [
  {
    id: "circle",
    name: "Circle",
    color: "#E65F5C",
    bg: "#FFECEB",
    spoken: "Circle. A circle is round like a sun, a ball, or a clock.",
    examples: [
      { label: "Sun", icon: "sun", spoken: "The sun is a circle." },
      { label: "Ball", icon: "ball", spoken: "A ball is a circle." },
      { label: "Clock", icon: "clock", spoken: "A clock is a circle." }
    ]
  },
  {
    id: "square",
    name: "Square",
    color: "#3B82C4",
    bg: "#E8F3FD",
    spoken: "Square. A square has four equal sides, like a window, a gift box, or a cracker.",
    examples: [
      { label: "Window", icon: "window", spoken: "A window can be a square." },
      { label: "Gift Box", icon: "gift", spoken: "A gift box is a square." },
      { label: "Cracker", icon: "cracker", spoken: "A cracker is a square." }
    ]
  },
  {
    id: "triangle",
    name: "Triangle",
    color: "#3E9C67",
    bg: "#E6F6EC",
    spoken: "Triangle. A triangle has three sides, like a pizza slice, a sailboat, or a tent.",
    examples: [
      { label: "Pizza", icon: "pizza", spoken: "A slice of pizza is a triangle." },
      { label: "Sailboat", icon: "sailboat", spoken: "A sailboat sail is a triangle." },
      { label: "Tent", icon: "tent", spoken: "A camping tent is a triangle." }
    ]
  },
  {
    id: "star",
    name: "Star",
    color: "#E59F00",
    bg: "#FFF6D6",
    spoken: "Star. A star has bright points, like a night star, a starfish, or a magic wand.",
    examples: [
      { label: "Night Star", icon: "star", spoken: "A twinkling star in the sky." },
      { label: "Starfish", icon: "starfish", spoken: "A starfish in the sea." },
      { label: "Wand", icon: "wand", spoken: "A star on a magic wand." }
    ]
  },
  {
    id: "heart",
    name: "Heart",
    color: "#E06390",
    bg: "#FDECF2",
    spoken: "Heart. Like a loving card, a sweet berry, or a soft pillow.",
    examples: [
      { label: "Card", icon: "card", spoken: "A heart on a happy card." },
      { label: "Berry", icon: "berry", spoken: "A sweet red berry." },
      { label: "Pillow", icon: "pillow", spoken: "A soft heart pillow." }
    ]
  },
  {
    id: "rectangle",
    name: "Rectangle",
    color: "#7C5CE0",
    bg: "#F1ECFE",
    spoken: "Rectangle. A rectangle is long, like a book, a door, or a bus.",
    examples: [
      { label: "Book", icon: "book", spoken: "A storybook is a rectangle." },
      { label: "Door", icon: "door", spoken: "A door is a rectangle." },
      { label: "Bus", icon: "bus", spoken: "A bus is a rectangle." }
    ]
  },
  {
    id: "oval",
    name: "Oval",
    color: "#2A9D8F",
    bg: "#E3F6F3",
    spoken: "Oval. An oval is a stretched circle, like an egg, a balloon, or a mirror.",
    examples: [
      { label: "Egg", icon: "egg", spoken: "An egg is an oval." },
      { label: "Balloon", icon: "balloon", spoken: "A balloon is an oval." },
      { label: "Mirror", icon: "mirror", spoken: "A hand mirror is an oval." }
    ]
  },
  {
    id: "diamond",
    name: "Diamond",
    color: "#EB7B26",
    bg: "#FFF0E3",
    spoken: "Diamond. A diamond has four pointy corners, like a kite, a gem, or a road sign.",
    examples: [
      { label: "Kite", icon: "kite", spoken: "A flying kite is a diamond." },
      { label: "Gem", icon: "gem", spoken: "A shiny gem is a diamond." },
      { label: "Road Sign", icon: "sign", spoken: "A yellow road sign is a diamond." }
    ]
  },
  {
    id: "crescent",
    name: "Crescent",
    color: "#5C6BC0",
    bg: "#EBEEF9",
    spoken: "Crescent. A crescent curves like the moon, a banana, or a croissant.",
    examples: [
      { label: "Moon", icon: "moon", spoken: "The moon in the night sky is a crescent." },
      { label: "Banana", icon: "banana", spoken: "A banana curves like a crescent." },
      { label: "Croissant", icon: "croissant", spoken: "A croissant is a crescent." }
    ]
  },
  {
    id: "pentagon",
    name: "Pentagon",
    color: "#3B82C4",
    bg: "#E8F3FD",
    spoken: "Pentagon. A pentagon has five sides, like a little house or a shiny badge.",
    examples: [
      { label: "House", icon: "house", spoken: "A house shape has five sides." },
      { label: "Badge", icon: "badge", spoken: "A star badge can be a pentagon." },
      { label: "Tent", icon: "tent", spoken: "A tall tent top looks pointy." }
    ]
  },
  {
    id: "hexagon",
    name: "Hexagon",
    color: "#D98A00",
    bg: "#FFF5D6",
    spoken: "Hexagon. A hexagon has six sides, like a honeycomb, a nut, or a floor tile.",
    examples: [
      { label: "Honeycomb", icon: "honeycomb", spoken: "Bees build hexagon honeycombs." },
      { label: "Hex Nut", icon: "nut", spoken: "A tool nut is a hexagon." },
      { label: "Tile", icon: "tile", spoken: "A hexagon tile fits together." }
    ]
  },
  {
    id: "semicircle",
    name: "Semicircle",
    color: "#E05A56",
    bg: "#FFEBE9",
    spoken: "Semicircle. A semicircle is half a circle, like a rainbow, a watermelon slice, or an umbrella.",
    examples: [
      { label: "Rainbow", icon: "rainbow", spoken: "A rainbow arches like a semicircle." },
      { label: "Watermelon", icon: "watermelon", spoken: "A watermelon slice is a semicircle." },
      { label: "Umbrella", icon: "umbrella", spoken: "An umbrella top is a semicircle." }
    ]
  }
];

export const CATEGORIES = {
  vehicles: {
    id: "vehicles",
    title: "Vehicles",
    color: "#3B82C4",
    bg: "#E8F3FD",
    items: [
      { id: "car", name: "Car", icon: "car", color: "#E65F5C", bg: "#FFECEB", spoken: "Car! Beep beep, a bright red car." },
      { id: "bus", name: "Bus", icon: "bus", color: "#D99400", bg: "#FFF6D6", spoken: "Bus! The wheels on the bus go round and round." },
      { id: "train", name: "Train", icon: "train", color: "#3B82C4", bg: "#E8F3FD", spoken: "Train! Choo choo goes the train." },
      { id: "airplane", name: "Airplane", icon: "airplane", color: "#3B9AE1", bg: "#E6F4FE", spoken: "Airplane! Flying high in the sky." },
      { id: "boat", name: "Boat", icon: "boat", color: "#2A78B8", bg: "#E6F0FA", spoken: "Boat! Floating gently on the water." },
      { id: "firetruck", name: "Fire Truck", icon: "firetruck", color: "#DC2626", bg: "#FEECEC", spoken: "Fire truck! Wee woo, here comes the fire truck." },
      { id: "bicycle", name: "Bicycle", icon: "bicycle", color: "#3E9C67", bg: "#E6F6EC", spoken: "Bicycle! Pedal, pedal on two wheels." },
      { id: "van", name: "Van", icon: "van", color: "#2A9D8F", bg: "#E3F6F3", spoken: "Van! Ready for a family ride." }
    ]
  },
  birds: {
    id: "birds",
    title: "Birds",
    color: "#2A9D8F",
    bg: "#E3F6F3",
    items: [
      { id: "duck", name: "Duck", icon: "duck", color: "#D99400", bg: "#FFF7DB", spoken: "Duck! Quack quack says the little duck." },
      { id: "owl", name: "Owl", icon: "owl", color: "#8C6239", bg: "#F4ECE4", spoken: "Owl! Hoo hoo says the night owl." },
      { id: "parrot", name: "Parrot", icon: "parrot", color: "#3E9C67", bg: "#E6F6EC", spoken: "Parrot! A colorful talking green parrot." },
      { id: "peacock", name: "Peacock", icon: "peacock", color: "#2563EB", bg: "#E8F0FE", spoken: "Peacock! Look at its bright dancing feathers." },
      { id: "penguin", name: "Penguin", icon: "penguin", color: "#334155", bg: "#EDF1F5", spoken: "Penguin! Waddle waddle on the snow." },
      { id: "crow", name: "Crow", icon: "crow", color: "#4B5563", bg: "#EFF1F4", spoken: "Crow! Caw caw says the clever crow." },
      { id: "chicken", name: "Chicken", icon: "chicken", color: "#D97724", bg: "#FFF1E2", spoken: "Chicken! Cluck cluck on the farm." },
      { id: "swan", name: "Swan", icon: "swan", color: "#3B82C4", bg: "#E9F3FC", spoken: "Swan! Gliding softly on the pond." }
    ]
  },
  fruits: {
    id: "fruits",
    title: "Fruits",
    color: "#E65F5C",
    bg: "#FFECEB",
    items: [
      { id: "apple", name: "Apple", icon: "apple", color: "#E65F5C", bg: "#FFECEB", spoken: "Apple! A crunchy sweet red apple." },
      { id: "banana", name: "Banana", icon: "banana", color: "#D99400", bg: "#FFF7DB", spoken: "Banana! A yummy yellow banana." },
      { id: "orange", name: "Orange", icon: "orange", color: "#EB7B26", bg: "#FFF0E3", spoken: "Orange! A juicy round orange." },
      { id: "grapes", name: "Grapes", icon: "grapes", color: "#8B5CF6", bg: "#F1EBFE", spoken: "Grapes! Sweet little purple grapes." },
      { id: "mango", name: "Mango", icon: "mango", color: "#E58A00", bg: "#FFF4DC", spoken: "Mango! A sweet golden mango." },
      { id: "watermelon", name: "Watermelon", icon: "watermelon", color: "#3E9C67", bg: "#E7F6EC", spoken: "Watermelon! Cool and juicy watermelon." },
      { id: "strawberry", name: "Strawberry", icon: "berry", color: "#E84A5F", bg: "#FDECEF", spoken: "Strawberry! A bright red strawberry." },
      { id: "pineapple", name: "Pineapple", icon: "pineapple", color: "#D98A00", bg: "#FFF6D8", spoken: "Pineapple! Sweet pineapple with spiky leaves." }
    ]
  },
  vegetables: {
    id: "vegetables",
    title: "Vegetables",
    color: "#3E9C67",
    bg: "#E6F6EC",
    items: [
      { id: "carrot", name: "Carrot", icon: "carrot", color: "#EB7B26", bg: "#FFF0E3", spoken: "Carrot! Crunchy orange carrot." },
      { id: "tomato", name: "Tomato", icon: "tomato", color: "#E64B45", bg: "#FFECEB", spoken: "Tomato! A round red tomato." },
      { id: "potato", name: "Potato", icon: "potato", color: "#B88346", bg: "#F7EFE5", spoken: "Potato! A cozy brown potato." },
      { id: "broccoli", name: "Broccoli", icon: "broccoli", color: "#2E8B57", bg: "#E6F6EC", spoken: "Broccoli! Looks like tiny green trees." },
      { id: "corn", name: "Corn", icon: "corn", color: "#D99400", bg: "#FFF7DB", spoken: "Corn! Sweet yellow corn on the cob." },
      { id: "pea", name: "Peas", icon: "pea", color: "#3E9C67", bg: "#E7F6EC", spoken: "Peas! Little green peas in a pod." },
      { id: "onion", name: "Onion", icon: "onion", color: "#A24E96", bg: "#F7EAF5", spoken: "Onion! A purple onion from the kitchen." },
      { id: "pumpkin", name: "Pumpkin", icon: "pumpkin", color: "#E6721A", bg: "#FFF0E2", spoken: "Pumpkin! A big round orange pumpkin." }
    ]
  },
  animals: {
    id: "animals",
    title: "Animals",
    color: "#D97B29",
    bg: "#FFF2E2",
    items: [
      { id: "cat", name: "Cat", icon: "cat", color: "#E08E2B", bg: "#FFF2DF", spoken: "Cat! Meow says the soft kitty cat." },
      { id: "dog", name: "Dog", icon: "dog", color: "#8C5A3C", bg: "#F4ECE4", spoken: "Dog! Woof woof says the friendly puppy." },
      { id: "elephant", name: "Elephant", icon: "elephant", color: "#6E7DAB", bg: "#ECEFF8", spoken: "Elephant! Big gentle elephant with a long trunk." },
      { id: "lion", name: "Lion", icon: "lion", color: "#D48A18", bg: "#FDF2DC", spoken: "Lion! Roar says the brave lion." },
      { id: "cow", name: "Cow", icon: "cow", color: "#475569", bg: "#EFF2F6", spoken: "Cow! Moo says the spotted cow." },
      { id: "monkey", name: "Monkey", icon: "monkey", color: "#8C5A3C", bg: "#F4ECE4", spoken: "Monkey! Ooh ooh aah aah says the playful monkey." },
      { id: "pig", name: "Pig", icon: "pig", color: "#E87A90", bg: "#FDECEF", spoken: "Pig! Oink oink says the pink piggy." },
      { id: "zebra", name: "Zebra", icon: "zebra", color: "#4B5563", bg: "#EFF1F4", spoken: "Zebra! Look at the black and white stripes." }
    ]
  }
};

export const DRAW_COLORS = [
  { name: "Red", value: "#E84A4A" },
  { name: "Orange", value: "#F2852C" },
  { name: "Yellow", value: "#F4C430" },
  { name: "Green", value: "#3CA36B" },
  { name: "Blue", value: "#3B82D6" },
  { name: "Purple", value: "#8A5CE6" },
  { name: "Pink", value: "#EB6CA0" },
  { name: "Brown", value: "#8C5A3C" },
  { name: "Dark Gray", value: "#364152" }
];

export const BRUSH_SIZES = [
  { id: "medium", label: "Medium", size: 12 },
  { id: "big", label: "Big", size: 24 },
  { id: "jumbo", label: "Jumbo", size: 38 }
];

export const EDU_DATA = {
  letters: LETTERS,
  numbers: NUMBERS,
  shapes: SHAPES,
  categories: CATEGORIES,
  drawColors: DRAW_COLORS,
  brushSizes: BRUSH_SIZES
};
