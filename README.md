# Amer Karim - Vector Algebra

The vectors chapter of the Thanawiya maths course as a working page: adding and subtracting vectors,
scaling one by a number, its length, its unit vector, the dot product, the angle between two vectors,
whether they are perpendicular or parallel, and the projection of one on another.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **Reads a vector** typed as `3,4`, `(3, 4)` or `1 2 3`, with a clear message for one component, four
  components, or text that is not a number.
- **Adding, subtracting and scaling** component by component, in two or three dimensions, refusing a
  pair that does not have the same number of components.
- **The length and the unit vector**: `|a|` and `a / |a|`, with the zero vector refused because it has
  no direction to point in.
- **The dot product and the angle**: `a.b = x1x2 + y1y2 + z1z2` and `cos(theta) = a.b / (|a||b|)`, with
  the cosine clamped so rounding can never ask for the arccosine of something just above one, and the
  angle rounded to six decimals of a degree so the page shows 45 rather than 44.999999985.
- **Perpendicular and parallel**: the dot product near zero for perpendicular, and the cosine at one or
  minus one for parallel, which also covers vectors pointing in opposite directions.
- **The projection** of one vector on another: the component along the other direction and the vector
  that goes with it.
- Refusals: a vector with the wrong number of components, mismatched sizes, and the zero vector wherever
  a direction is needed.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/vector-algebra.test.mjs` - the suite.

## License

MIT, Amer Karim.