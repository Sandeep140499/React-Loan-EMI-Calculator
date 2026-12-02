import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateEMI,validate} from './emi.js';
test('standard loan',()=>{const r=calculateEMI({amount:500000,rate:8.5,tenure:5});assert.equal(r.emi.toFixed(2),'10258.27');assert.equal(r.interest.toFixed(2),'115495.94');});
test('zero interest',()=>{assert.deepEqual(calculateEMI({amount:12000,rate:0,tenure:1}),{emi:1000,total:12000,interest:0});});
test('invalid inputs',()=>{for(const v of [{amount:'',rate:8,tenure:1},{amount:-1,rate:8,tenure:1},{amount:100,rate:-1,tenure:1},{amount:100,rate:8,tenure:0},{amount:100,rate:8,tenure:1.5},{amount:100,rate:'',tenure:1}]){assert.ok(Object.keys(validate(v)).length);assert.throws(()=>calculateEMI(v));}});
