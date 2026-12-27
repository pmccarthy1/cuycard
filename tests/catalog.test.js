import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { collections, friends, validDiscoveryIds } from "../lib/catalog.js";

test("only known discoveries in a non-empty bounded batch are accepted", () => {
  assert.equal(validDiscoveryIds(["biscuit", "poppy"]), true);
  assert.equal(validDiscoveryIds(["maple"]), true);
  assert.equal(validDiscoveryIds([]), false);
  assert.equal(validDiscoveryIds(["unknown"]), false);
  assert.equal(validDiscoveryIds(["biscuit", null]), false);
  assert.equal(validDiscoveryIds(Array(friends.length + 1).fill("biscuit")), false);
});

test("three separate collections each contain four friends", () => {
  const sound = collections.find(collection => collection.id === "sounds");
  const movement = collections.find(collection => collection.id === "movements");
  const foods = collections.find(collection => collection.id === "foods");
  assert.equal(sound.friends.some(friend => friend.id === "poppy"), false);
  assert.equal(sound.friends.some(friend => friend.id === "biscuit"), true);
  assert.equal(movement.friends.some(friend => friend.id === "poppy"), true);
  assert.equal(movement.friends.some(friend => friend.id === "biscuit"), false);
  const ids = collections.flatMap(collection => collection.friends.map(friend => friend.id));
  assert.equal(new Set(ids).size, friends.length);
  assert.equal(ids.length, friends.length);
  assert.equal(friends.length, 12);
  assert.deepEqual(collections.map(collection => collection.friends.length), [4, 4, 4]);
  assert.deepEqual(foods.friends.map(friend => [friend.id, friend.food]), [
    ["willow", "Lettuce"], ["dottie", "Hay"], ["gus", "Pellets"], ["maple", "Veggies"]
  ]);
});

test("the playable friends match the stamp book and every friend can be unlocked", async () => {
  const script = await readFile(new URL("../public/script.js", import.meta.url), "utf8");
  const data = runInNewContext(`${script.split("const cards =")[0]}\n({ friends, questions })`);
  assert.deepEqual(Array.from(data.friends, friend => friend.id), friends.map(friend => friend.id));
  assert.equal(data.questions.length, friends.length);
  for (const friend of data.friends) {
    assert.ok(friend.coat && friend.interests && friend.favoriteFood && friend.fact);
    const entry = friends.find(item => item.id === friend.id);
    assert.equal(Boolean(friend.audio), entry.category === "sounds");
    assert.equal(friend.food, entry.food);
    if (entry.category === "foods") assert.ok(friend.foodIcon);
  }
  for (const question of data.questions) assert.ok(question.answers.includes(question.correct));
});

test("each food friend has a distinct snack illustration", async () => {
  const script = await readFile(new URL("../public/script.js", import.meta.url), "utf8");
  const data = runInNewContext(`${script.split("const cards =")[0]}\n${script.slice(script.indexOf("function pigIllustration("), script.indexOf("function portrait("))}\n({ friends, pigIllustration })`);
  const snacks = data.friends.filter(friend => friend.food).map(friend => {
    const illustration = data.pigIllustration(friend);
    const snack = illustration.match(/<g class="nibble-food">([\s\S]*?)<\/g>/);
    assert.ok(snack, `${friend.name} needs a snack illustration`);
    assert.doesNotMatch(snack[1], /undefined/);
    return snack[1];
  });
  assert.equal(new Set(snacks).size, 4);
  assert.doesNotMatch(data.pigIllustration(data.friends.find(friend => friend.id === "poppy")), /nibble-food/);
  assert.throws(() => data.pigIllustration({ id: "unknown", food: "Unknown" }), /Missing snack illustration/);
});
