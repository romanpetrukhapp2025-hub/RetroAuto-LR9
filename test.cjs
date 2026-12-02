const assert = require('node:assert/strict');
const calc = require('./widget.js');
let n=0;
function test(name, fn) {fn(); console.log('PASS:',name); n++;}
test('Happy Path',()=>assert.equal(calc('1','classic',false,false).total,10000));
test('Доп. послуги',()=>assert.equal(calc('2','premium',true,true).total,41300));
for(const v of ['', ' ', '0','-5','9999999999999999','2.5','abc','Infinity','NaN','11']) test('Некоректне значення '+JSON.stringify(v),()=>assert.equal(calc(v,'classic',false,false).field,'count'));
test('Максимум',()=>assert.equal(calc('10','rare',true,true).total,356500));
test('Невідомий select',()=>assert.equal(calc('1','toString',false,false).field,'type'));
test('Швидкі зміни',()=>{for(let i=0;i<1000;i++) assert.equal(calc(String(i%10+1),'classic',false,false).total,(i%10+1)*10000);});
console.log(`${n} tests passed`);
