'use strict';
// 《回声突围》部分源码公开。摘自 3.0 的 src/sim.js，包含 1.0 和 2.0 沿用的射线检测算法。
// 传入眼睛位置、单位方向、目标距离和掩体列表。距离单位与游戏坐标一致。
// 运行 node example.cjs 可检查无遮挡、低矮掩体及前后两层掩体。
const { min, max, sin, cos } = Math;

function direction(y, p) {
  return [-sin(y) * cos(p), sin(p), -cos(y) * cos(p)];
}

function rayCover(x, y, z, dx, dy, dz, dist, cover) {
  for (const b of cover) {
    const xi = 1 / (dx || 1e-9), yi = 1 / (dy || 1e-9), zi = 1 / (dz || 1e-9);
    const x1 = (b.x - b.w / 2 - x) * xi, x2 = (b.x + b.w / 2 - x) * xi;
    const y1 = -y * yi, y2 = (b.h - y) * yi;
    const z1 = (b.z - b.d / 2 - z) * zi, z2 = (b.z + b.d / 2 - z) * zi;
    const near = max(min(x1, x2), min(y1, y2), min(z1, z2));
    const far = min(max(x1, x2), max(y1, y2), max(z1, z2));
    if (far >= near && near > 0 && near < dist) dist = near;
  }
  return dist;
}

module.exports = { direction, rayCover };
if (require.main === module) {
  const assert = require('node:assert/strict');
  const near = { x: 0, z: -4, w: 2, d: 2, h: 2 };
  const far = { ...near, z: -8 };
  const test = (boxes, target = 12) => rayCover(0, 1.62, 0, ...direction(0, 0), target, boxes);
  assert.equal(test([]), 12);
  assert.equal(test([{ ...near, h: 1 }]), 12);
  assert.equal(test([far, near]), 3);
  assert.equal(test([near, far]), 3);
  assert.equal(test([near], 2), 2);
  console.log('全部通过。视线高度为 1.62，越过高 1 的矮墙，撞上前方距离为 3 的高墙。');
}
