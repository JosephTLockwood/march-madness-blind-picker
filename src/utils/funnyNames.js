const ADJECTIVES = [
  "Angry", "Sleepy", "Confused", "Fancy", "Dramatic",
  "Spicy", "Chaotic", "Grumpy", "Mysterious", "Fluffy",
  "Chunky", "Sneaky", "Sassy", "Dizzy", "Cranky",
  "Wobbly", "Sparkly", "Feisty", "Jolly", "Nerdy",
  "Funky", "Gloomy", "Peppy", "Rowdy", "Salty",
  "Turbo", "Cosmic", "Reckless", "Chill", "Majestic",
  "Soggy", "Hangry",
];

const MASCOTS = [
  { noun: "Wombats", emoji: "\u{1F43B}" },
  { noun: "Penguins", emoji: "\u{1F427}" },
  { noun: "Llamas", emoji: "\u{1F999}" },
  { noun: "Raccoons", emoji: "\u{1F99D}" },
  { noun: "Potatoes", emoji: "\u{1F954}" },
  { noun: "Toasters", emoji: "\u{1F35E}" },
  { noun: "Narwhals", emoji: "\u{1F433}" },
  { noun: "Pickles", emoji: "\u{1F952}" },
  { noun: "Pigeons", emoji: "\u{1F426}" },
  { noun: "Sloths", emoji: "\u{1F9A5}" },
  { noun: "Dumplings", emoji: "\u{1F95F}" },
  { noun: "Cacti", emoji: "\u{1F335}" },
  { noun: "Mushrooms", emoji: "\u{1F344}" },
  { noun: "Pandas", emoji: "\u{1F43C}" },
  { noun: "Blobfish", emoji: "\u{1F421}" },
  { noun: "Hedgehogs", emoji: "\u{1F994}" },
  { noun: "Flamingos", emoji: "\u{1F9A9}" },
  { noun: "Tacos", emoji: "\u{1F32E}" },
  { noun: "Unicorns", emoji: "\u{1F984}" },
  { noun: "Otters", emoji: "\u{1F9A6}" },
  { noun: "Owls", emoji: "\u{1F989}" },
  { noun: "Crabs", emoji: "\u{1F980}" },
  { noun: "Koalas", emoji: "\u{1F428}" },
  { noun: "Waffles", emoji: "\u{1F9C7}" },
  { noun: "Yetis", emoji: "\u2744\uFE0F" },
  { noun: "Badgers", emoji: "\u{1F9A1}" },
  { noun: "Squids", emoji: "\u{1F991}" },
  { noun: "Lobsters", emoji: "\u{1F99E}" },
  { noun: "Parrots", emoji: "\u{1F99C}" },
  { noun: "Goats", emoji: "\u{1F410}" },
  { noun: "Snails", emoji: "\u{1F40C}" },
  { noun: "Dragons", emoji: "\u{1F409}" },
  { noun: "Sharks", emoji: "\u{1F988}" },
  { noun: "Noodles", emoji: "\u{1F35C}" },
  { noun: "Foxes", emoji: "\u{1F98A}" },
  { noun: "Pretzels", emoji: "\u{1F968}" },
  { noun: "Frogs", emoji: "\u{1F438}" },
  { noun: "Burritos", emoji: "\u{1F32F}" },
  { noun: "Bees", emoji: "\u{1F41D}" },
  { noun: "Cupcakes", emoji: "\u{1F9C1}" },
  { noun: "Coconuts", emoji: "\u{1F965}" },
  { noun: "Dodos", emoji: "\u{1F9A4}" },
  { noun: "Dolphins", emoji: "\u{1F42C}" },
  { noun: "Bananas", emoji: "\u{1F34C}" },
  { noun: "Nuggets", emoji: "\u{1F357}" },
  { noun: "Lions", emoji: "\u{1F981}" },
  { noun: "Avocados", emoji: "\u{1F951}" },
  { noun: "Bats", emoji: "\u{1F987}" },
  { noun: "Scorpions", emoji: "\u{1F982}" },
  { noun: "Donuts", emoji: "\u{1F369}" },
  { noun: "Eagles", emoji: "\u{1F985}" },
  { noun: "Ducks", emoji: "\u{1F986}" },
  { noun: "Hamsters", emoji: "\u{1F439}" },
  { noun: "Hippos", emoji: "\u{1F99B}" },
  { noun: "Pizzas", emoji: "\u{1F355}" },
  { noun: "Zebras", emoji: "\u{1F993}" },
  { noun: "Peanuts", emoji: "\u{1F95C}" },
  { noun: "Kangaroos", emoji: "\u{1F998}" },
  { noun: "Pancakes", emoji: "\u{1F95E}" },
  { noun: "Mammoths", emoji: "\u{1F9A3}" },
  { noun: "Cookies", emoji: "\u{1F36A}" },
  { noun: "Seals", emoji: "\u{1F9AD}" },
  { noun: "Peppers", emoji: "\u{1F336}\uFE0F" },
  { noun: "Ants", emoji: "\u{1F41C}" },
  { noun: "Cherries", emoji: "\u{1F352}" },
  { noun: "Rabbits", emoji: "\u{1F430}" },
];

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateFunnyNames(count = 64) {
  const shuffledMascots = shuffle(MASCOTS).slice(0, count);
  const shuffledAdjs = shuffle(ADJECTIVES);

  const picked = shuffledMascots.map((mascot, i) => ({
    name: `${shuffledAdjs[i % shuffledAdjs.length]} ${mascot.noun}`,
    emoji: mascot.emoji,
  }));

  return { list: picked, map: {} };
}

export function assignFunnyNames(teams) {
  const { list } = generateFunnyNames(teams.length);
  const map = {};
  teams.forEach((team, i) => {
    map[team.id] = list[i];
  });
  return map;
}
