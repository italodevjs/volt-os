import {test} from 'node:test';import assert from 'node:assert/strict';import {Vehicle} from '../src/model.mjs';
test('precharge and propulsion',()=>{const v=new Vehicle();v.start();for(let i=0;i<100;i++)v.step(.05,1);assert.equal(v.state,'READY');assert.ok(v.speed>0);assert.ok(v.soc<.8);});
test('thermal fault inhibits propulsion',()=>{const v=new Vehicle();v.cells[0].temp=65;v.start();v.step(.05,1);assert.equal(v.state,'FAULT');assert.equal(v.speed,0);});
test('invalid time step rejected',()=>assert.throws(()=>new Vehicle().step(1)));
