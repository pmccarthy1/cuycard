import assert from "node:assert/strict";
import test from "node:test";
import { collections, validDiscoveryIds } from "../lib/catalog.js";

test("only known discoveries in a non-empty bounded batch are accepted", () => {
  assert.equal(validDiscoveryIds(["biscuit", "poppy"]), true);
  assert.equal(validDiscoveryIds([]), false);
  assert.equal(validDiscoveryIds(["unknown"]), false);
  assert.equal(validDiscoveryIds(["biscuit", null]), false);
  assert.equal(validDiscoveryIds(Array(8).fill("biscuit")), false);
});

test("sound and movement collections include the appropriate friends", () => {
  const sound = collections.find(collection => collection.id === "sounds");
  const movement = collections.find(collection => collection.id === "movements");
  assert.equal(sound.friends.some(friend => friend.id === "poppy"), false);
  assert.equal(sound.friends.some(friend => friend.id === "biscuit"), true);
  assert.equal(movement.friends.some(friend => friend.id === "poppy"), true);
  assert.equal(movement.friends.some(friend => friend.id === "biscuit"), true);
});
