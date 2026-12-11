// Amer Karim Vector Algebra - adding, scaling, the dot product and the angle between vectors (no DOM)
(function (root) {
  'use strict';

  // Read a vector typed as "3,4" or "(3, 4)" or "1 2 3" into a list of numbers.
  function parseVector(text) {
    if (Array.isArray(text)) return text.map(function (x) { return num(x, 'مكوّن'); });
    var s = String(text === undefined || text === null ? '' : text).replace(/[()\[\]]/g, '').trim();
    if (!s) throw new Error('اكتب المتجه الأول، مثلاً 3,4');
    var parts = s.split(/[\s,;]+/).filter(function (p) { return p !== ''; });
    if (parts.length < 2) throw new Error('المتجه لازم يكون فيه مكوّنين على الأقل');
    if (parts.length > 3) throw new Error('المتجه هنا مكوّنين أو تلاتة بس');
    return parts.map(function (p) { return num(p, 'مكوّن'); });
  }

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function vec(v, name) {
    if (!Array.isArray(v)) throw new Error(name + ' لازم يكون قائمة أرقام');
    if (v.length < 2 || v.length > 3) throw new Error(name + ' لازم يكون مكوّنين أو تلاتة');
    return v.map(function (x) { return num(x, name); });
  }
  function sameSize(a, b) {
    if (a.length !== b.length) throw new Error('المتجهين لازم يكونوا بنفس عدد المكوّنات');
  }
  function tidy(x) { return Math.round(x * 1e9) / 1e9; }

  function add(a, b) {
    var x = vec(a, 'المتجه الأول'), y = vec(b, 'المتجه الثاني');
    sameSize(x, y);
    return x.map(function (v, i) { return tidy(v + y[i]); });
  }

  function subtract(a, b) {
    var x = vec(a, 'المتجه الأول'), y = vec(b, 'المتجه الثاني');
    sameSize(x, y);
    return x.map(function (v, i) { return tidy(v - y[i]); });
  }

  function scale(a, k) {
    var x = vec(a, 'المتجه');
    var s = num(k, 'المعامل');
    return x.map(function (v) { return tidy(v * s); });
  }

  function magnitude(a) {
    var x = vec(a, 'المتجه');
    var sum = 0;
    for (var i = 0; i < x.length; i++) sum += x[i] * x[i];
    return tidy(Math.sqrt(sum));
  }

  // The unit vector in the same direction, refused for the zero vector, which has no direction.
  function unit(a) {
    var m = magnitude(a);
    if (m === 0) throw new Error('المتجه الصفري ملوش اتجاه، فمفيش متجه وحدة');
    return scale(a, 1 / m);
  }

  function dot(a, b) {
    var x = vec(a, 'المتجه الأول'), y = vec(b, 'المتجه الثاني');
    sameSize(x, y);
    var sum = 0;
    for (var i = 0; i < x.length; i++) sum += x[i] * y[i];
    return tidy(sum);
  }

  // The angle between two vectors in degrees, from cos(theta) = a.b / (|a| |b|).
  function angleBetween(a, b) {
    var ma = magnitude(a), mb = magnitude(b);
    if (ma === 0 || mb === 0) throw new Error('مفيش زاوية مع متجه صفري');
    var c = dot(a, b) / (ma * mb);
    if (c > 1) c = 1;
    if (c < -1) c = -1;
    // six decimals of a degree is far past anything the page needs, and it clears the floating point noise
    return Math.round(Math.acos(c) * 180 / Math.PI * 1e6) / 1e6;
  }

  function isPerpendicular(a, b) {
    return Math.abs(dot(a, b)) < 1e-9;
  }

  // Parallel when one is a multiple of the other, which is when every cross term cancels.
  function isParallel(a, b) {
    var x = vec(a, 'المتجه الأول'), y = vec(b, 'المتجه الثاني');
    sameSize(x, y);
    var mx = magnitude(x), my = magnitude(y);
    if (mx === 0 || my === 0) throw new Error('المتجه الصفري ملوش اتجاه');
    var c = dot(x, y) / (mx * my);
    return Math.abs(Math.abs(c) - 1) < 1e-9;
  }

  // The part of a along b: the scalar projection a.b / |b| and the vector that goes with it.
  function projectionOf(a, b) {
    var mb = magnitude(b);
    if (mb === 0) throw new Error('مفيش إسقاط على متجه صفري');
    var scalar = dot(a, b) / mb;
    var dir = unit(b);
    return { scalar: tidy(scalar), vector: scale(dir, scalar) };
  }

  var api = {
    parseVector: parseVector,
    add: add,
    subtract: subtract,
    scale: scale,
    magnitude: magnitude,
    unit: unit,
    dot: dot,
    angleBetween: angleBetween,
    isPerpendicular: isPerpendicular,
    isParallel: isParallel,
    projectionOf: projectionOf
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.VectorAlgebra = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);