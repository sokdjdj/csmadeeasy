// Each function returns an array of { stack, note } frames.
export function postfixFrames(text) {
  const stack = [], out = [{ stack: [], note: 'Read tokens left to right.' }];
  const ops = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b };
  const say = (note) => out.push({ stack: [...stack], note });
  for (const t of text.trim().split(/\s+/)) {
    if (ops[t]) {
      if (stack.length < 2) { say(`${t} needs two values: invalid expression`); return out; }
      const b = stack.pop(), a = stack.pop();
      stack.push(ops[t](a, b));
      say(`Pop ${b} and ${a}, push ${a} ${t} ${b} = ${stack.at(-1)}`);
    } else if (Number.isFinite(Number(t))) { stack.push(Number(t)); say(`Push ${t}`); }
    else { say(`"${t}" is not a number or operator`); return out; }
  }
  say(stack.length === 1 ? `Result: ${stack[0]}` : 'Invalid expression');
  return out;
}

export function bracketFrames(text) {
  const stack = [], out = [{ stack: [], note: 'Push openers, match closers.' }];
  const pair = { ')': '(', ']': '[', '}': '{' };
  const say = (note) => out.push({ stack: [...stack], note });
  for (const c of text) {
    if ('([{'.includes(c)) { stack.push(c); say(`Push ${c}`); }
    else if (pair[c]) {
      if (stack.at(-1) !== pair[c]) { say(`${c} has no matching opener: not balanced`); return out; }
      stack.pop(); say(`${c} matches: pop`);
    }
  }
  say(stack.length ? 'Openers left over: not balanced' : 'Balanced');
  return out;
}

export function fibFrames(text, useMemo) {
  const n = Math.min(10, Math.max(0, Math.floor(Number(text)) || 0));
  const stack = [], memo = new Map(), out = [];
  let calls = 0;
  const say = (note) => out.push({ stack: [...stack], note: `${note} (calls so far: ${calls})` });
  const fib = (k) => {
    calls++;
    stack.push(`fib(${k})`);
    say(`Call fib(${k})`);
    let r = memo.get(k);
    if (useMemo && r !== undefined) say(`fib(${k}) is in the memo: ${r}`);
    else {
      r = k < 2 ? k : fib(k - 1) + fib(k - 2);
      memo.set(k, r);
      say(`fib(${k}) returns ${r}`);
    }
    stack.pop();
    return r;
  };
  fib(n);
  return out;
}
