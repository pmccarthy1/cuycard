export const friends = [
  { id: "biscuit", name: "Biscuit", sound: true, color: "#eac4a1" },
  { id: "mochi", name: "Mochi", sound: true, color: "#ecd6d2" },
  { id: "pepper", name: "Pepper", sound: true, color: "#cad6bc" },
  { id: "poppy", name: "Poppy", sound: false, color: "#d8d5df" },
  { id: "clover", name: "Clover", sound: false, color: "#d4e4cd" },
  { id: "truffle", name: "Truffle", sound: false, color: "#dbcfdf" },
  { id: "pickle", name: "Pickle", sound: true, color: "#efc6b8" },
  { id: "hazel", name: "Hazel", sound: false, color: "#f0d7ab" },
  { id: "willow", name: "Willow", sound: false, color: "#d8d2bf" },
  { id: "dottie", name: "Dottie", sound: false, color: "#e5d9ea" },
  { id: "gus", name: "Gus", sound: false, color: "#cfdde2" }
];

export const collections = [
  { id: "sounds", name: "Sound friends", description: "Friends with real recorded sounds", friends: friends.filter(friend => friend.sound) },
  { id: "movements", name: "Moving friends", description: "Friends with their own little moves", friends: friends.filter(friend => !friend.sound) }
];

export function validDiscoveryIds(ids) {
  const known = new Set(friends.map(friend => friend.id));
  return Array.isArray(ids) && ids.length > 0 && ids.length <= friends.length &&
    ids.every(id => typeof id === "string" && known.has(id));
}
