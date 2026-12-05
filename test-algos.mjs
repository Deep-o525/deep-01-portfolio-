import { recordSteps, makeArray } from './src/algorithms/sorts.js';
import { ALGORITHMS, ALGO_ORDER } from './src/content.js';
let bad = 0;
const trials = 400;
for (const key of ALGO_ORDER) {
  // build the displayed plain JS, with counters injected only for this test
  const src = ALGORITHMS[key].code.js.map((l) => l.t).join('\n');
  const name = src.match(/function (\w+)/)[1];
  const counted = src
    .replace(/(a\[[^\]]+\] > a\[[^\]]+\])/g, '(C.c++, $1)')
    .replace(/(\[a\[[^\n]*\] = \[[^\n]*\];)/g, 'C.s++; $1');
  const plain = new Function('C', counted + `; return ${name};`);
  for (let t = 0; t < trials; t++) {
    const kind = ['random', 'sorted', 'reversed', 'nearly'][t % 4];
    const n = 2 + Math.floor(Math.random() * 38);
    const input = makeArray(kind, n);
    const C = { c: 0, s: 0 };
    const arr = input.slice(); plain(C)(arr);
    const steps = recordSteps(key, input);
    const last = steps[steps.length - 1];
    const want = input.slice().sort((x, y) => x - y);
    const ok = JSON.stringify(Array.from(last.arr)) === JSON.stringify(want) && JSON.stringify(arr) === JSON.stringify(want)
      && last.comparisons === C.c && last.swaps === C.s;
    if (!ok) { bad++; console.log('MISMATCH', key, kind, n, input.join(','), last.comparisons, C.c, last.swaps, C.s); break; }
  }
  // facts quoted on screen
  const n = 12;
  const sorted = recordSteps(key, makeArray('sorted', n)).at(-1), rev = recordSteps(key, makeArray('reversed', n)).at(-1);
  console.log(key.padEnd(10), 'sorted c/s', sorted.comparisons, sorted.swaps, '| reversed c/s', rev.comparisons, rev.swaps, '| n(n-1)/2 =', n * (n - 1) / 2, '| n-1 =', n - 1);
}
// stability example from the text
const st = (() => { const a = [[2,'a'],[2,'b'],[1,'c']]; const b = a.map(x=>x.slice());
  for (let i=0;i<b.length-1;i++){let m=i;for(let j=i+1;j<b.length;j++) if(b[m][0]>b[j][0]) m=j; if(m!==i)[b[i],b[m]]=[b[m],b[i]];} return b.map(x=>x[0]+x[1]).join(' '); })();
console.log('selection stability example ->', st);
console.log(bad ? 'FAILED' : 'ALL OK');
