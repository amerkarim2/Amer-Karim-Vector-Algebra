import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const V = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("reading a vector out of what was typed", () => {
  assert.deepEqual(V.parseVector("3,4"), [3, 4]);
  assert.deepEqual(V.parseVector("(3, 4)"), [3, 4]);
  assert.deepEqual(V.parseVector("1 2 3"), [1, 2, 3]);
  assert.deepEqual(V.parseVector("-2.5, 0"), [-2.5, 0]);
  assert.deepEqual(V.parseVector([1, 2]), [1, 2]);
  assert.throws(() => V.parseVector(""), /اكتب المتجه/);
  assert.throws(() => V.parseVector("5"), /مكوّنين على الأقل/);
  assert.throws(() => V.parseVector("1,2,3,4"), /تلاتة بس/);
  assert.throws(() => V.parseVector("a,b"), /مش رقم/);
});

test("adding, subtracting and scaling", () => {
  assert.deepEqual(V.add([3, 4], [1, 2]), [4, 6]);
  assert.deepEqual(V.subtract([3, 4], [1, 2]), [2, 2]);
  assert.deepEqual(V.scale([1, 2], 3), [3, 6]);
  assert.deepEqual(V.scale([1, 2], -1), [-1, -2]);
  assert.deepEqual(V.add([1, 2, 3], [1, 1, 1]), [2, 3, 4]);
  assert.throws(() => V.add([1, 2], [1, 2, 3]), /نفس عدد المكوّنات/);
});

test("the length and the unit vector", () => {
  close(V.magnitude([3, 4]), 5, 1e-12, "the three four five triangle");
  close(V.magnitude([1, 2, 2]), 3, 1e-12, "in three dimensions");
  assert.deepEqual(V.unit([3, 4]), [0.6, 0.8]);
  close(V.magnitude(V.unit([2, 3, 6])), 1, 1e-12, "the unit vector is one long");
  assert.throws(() => V.unit([0, 0]), /الصفري/);
});

test("the dot product and the angle between vectors", () => {
  assert.equal(V.dot([1, 2], [3, 4]), 11);
  assert.equal(V.dot([1, 0], [0, 1]), 0, "perpendicular vectors dot to zero");
  close(V.angleBetween([1, 0], [1, 1]), 45, 1e-9, "forty five degrees");
  close(V.angleBetween([1, 0], [0, 1]), 90, 1e-9, "a right angle");
  close(V.angleBetween([1, 0], [-1, 0]), 180, 1e-9, "back to back");
  close(V.angleBetween([2, 0], [1, 1]), 45, 1e-9, "the lengths do not change the angle");
  assert.throws(() => V.angleBetween([0, 0], [1, 0]), /صفري/);
});

test("perpendicular and parallel", () => {
  assert.equal(V.isPerpendicular([1, 0], [0, 1]), true);
  assert.equal(V.isPerpendicular([2, 3], [-3, 2]), true);
  assert.equal(V.isPerpendicular([1, 1], [1, 0]), false);
  assert.equal(V.isParallel([1, 2], [2, 4]), true);
  assert.equal(V.isParallel([1, 2], [-2, -4]), true, "the opposite direction still counts");
  assert.equal(V.isParallel([1, 2], [2, 5]), false);
  assert.throws(() => V.isParallel([0, 0], [1, 2]), /الصفري/);
});

test("the projection of one vector on another", () => {
  const p = V.projectionOf([3, 4], [1, 0]);
  assert.equal(p.scalar, 3, "the shadow along the x axis is three long");
  assert.deepEqual(p.vector, [3, 0]);
  const q = V.projectionOf([1, 1], [0, 2]);
  assert.equal(q.scalar, 1, "onto the y axis");
  assert.deepEqual(q.vector, [0, 1]);
  assert.equal(V.projectionOf([1, 0], [0, 1]).scalar, 0, "nothing along a perpendicular direction");
  assert.throws(() => V.projectionOf([1, 1], [0, 0]), /صفري/);
});