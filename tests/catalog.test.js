import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { collections, friends, validDiscoveryIds } from "../lib/catalog.js";

test("only known discoveries in a non-empty bounded batch are accepted", () => {
  assert.equal(validDiscoveryIds(["biscuit", "poppy"]), true);
  assert.equal(validDiscoveryIds([]), false);
  assert.equal(validDiscoveryIds(["unknown"]), false);
  assert.equal(validDiscoveryIds(["biscuit", null]), false);
  assert.equal(validDiscoveryIds(Array(friends.length + 1).fill("biscuit")), false);
});

test("sound and movement collections are separate and cover all friends", () => {
  const sound = collections.find(collection => collection.id === "sounds");
  const movement = collections.find(collection => collection.id === "movements");
  assert.equal(sound.friends.some(friend => friend.id === "poppy"), false);
  assert.equal(sound.friends.some(friend => friend.id === "biscuit"), true);
  assert.equal(movement.friends.some(friend => friend.id === "poppy"), true);
  assert.equal(movement.friends.some(friend => friend.id === "biscuit"), false);
  const ids = collections.flatMap(collection => collection.friends.map(friend => friend.id));
  assert.equal(new Set(ids).size, friends.length);
  assert.equal(ids.length, friends.length);
});

test("the playable friends match the stamp book and every friend can be unlocked", async () => {
  const script = await readFile(new URL("../public/script.js", import.meta.url), "utf8");
  const data = runInNewContext(`${script.split("const cards =")[0]}\n({ friends, questions })`);
  assert.deepEqual(Array.from(data.friends, friend => friend.id), friends.map(friend => friend.id));
  assert.equal(data.questions.length, friends.length);
  for (const friend of data.friends) {
    assert.ok(friend.coat && friend.interests && friend.favoriteFood && friend.fact);
    assert.equal(Boolean(friend.audio), friends.find(item => item.id === friend.id).sound);
  }
  for (const question of data.questions) assert.ok(question.answers.includes(question.correct));
});
