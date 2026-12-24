import assert from 'node:assert/strict';
import { add, createCart, total } from './cart.mjs';

const ana = add(createCart(), 'book', 1250);
const ben = add(createCart(), 'pen', 200, 3);
assert.equal(total(ben), 600, `ben should pay 600, not ${total(ben)}`);
assert.equal(total(ana), 1250);
console.log('ok');
