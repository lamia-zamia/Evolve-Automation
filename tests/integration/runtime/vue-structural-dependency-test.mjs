import assert from "node:assert/strict";

import * as vue from "vue";

function observeStructure() {
  const root = vue.reactive({
    resource: { Food: { amount: 10, rate: 2 } },
    city: { observatory: { on: 0 } },
  });
  const structure = root.city.observatory;
  let structureIterations = 0;
  let ownOnChecks = 0;
  const stopStructure = vue.watchEffect(
    () => {
      const candidate = root.city.observatory;
      if (candidate !== null && typeof candidate === "object") {
        Reflect.ownKeys(candidate);
      }
      structureIterations += 1;
    },
    { flush: "sync" },
  );
  const stopOwnCheck = vue.watchEffect(
    () => {
      Object.hasOwn(structure, "on");
      ownOnChecks += 1;
    },
    { flush: "sync" },
  );

  structure.on = 1;
  root.resource.Food.amount += 1;
  root.resource.Food.rate += 1;
  const hotWrites = [structureIterations, ownOnChecks];
  structure.added = true;
  const add = [structureIterations, ownOnChecks];
  delete structure.on;
  const remove = [structureIterations, ownOnChecks];
  root.city.observatory = 0;
  const replacement = [structureIterations, ownOnChecks];
  stopStructure();
  stopOwnCheck();
  return { hotWrites, add, remove, replacement };
}

const result = observeStructure();
assert.deepEqual(result.hotWrites, [1, 1]);
assert.deepEqual(result.add, [2, 1]);
assert.deepEqual(result.remove, [3, 1]);
assert.deepEqual(result.replacement, [4, 1]);
console.log("pinned Vue structural dependency checks passed");
