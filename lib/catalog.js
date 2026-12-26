export const friends = [
  { id: "biscuit", name: "Biscuit", category: "sounds", color: "#eac4a1" },
  { id: "mochi", name: "Mochi", category: "sounds", color: "#ecd6d2" },
  { id: "pepper", name: "Pepper", category: "sounds", color: "#cad6bc" },
  { id: "poppy", name: "Poppy", category: "movements", color: "#d8d5df" },
  { id: "clover", name: "Clover", category: "movements", color: "#d4e4cd" },
  { id: "truffle", name: "Truffle", category: "movements", color: "#dbcfdf" },
  { id: "pickle", name: "Pickle", category: "sounds", color: "#efc6b8" },
  { id: "hazel", name: "Hazel", category: "movements", color: "#f0d7ab" },
  { id: "willow", name: "Willow", category: "foods", food: "Lettuce", color: "#d8d2bf" },
  { id: "dottie", name: "Dottie", category: "foods", food: "Hay", color: "#e5d9ea" },
  { id: "gus", name: "Gus", category: "foods", food: "Pellets", color: "#cfdde2" },
  { id: "maple", name: "Maple", category: "foods", food: "Veggies", color: "#f0d0b9" }
];

export const collections = [
  { id: "sounds", name: "Sound friends", description: "Friends with real recorded sounds", friends: friends.filter(friend => friend.category === "sounds") },
  { id: "movements", name: "Moving friends", description: "Friends with their own little moves", friends: friends.filter(friend => friend.category === "movements") },
  { id: "foods", name: "Food friends", description: "Friends sharing foods guinea pigs need", friends: friends.filter(friend => friend.category === "foods") }
];

export function validDiscoveryIds(ids) {
  const known = new Set(friends.map(friend => friend.id));
  return Array.isArray(ids) && ids.length > 0 && ids.length <= friends.length &&
    ids.every(id => typeof id === "string" && known.has(id));
}
