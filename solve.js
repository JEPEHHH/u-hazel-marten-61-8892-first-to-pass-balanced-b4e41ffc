const { createReadStream } = require('node:fs');
const { createInterface } = require('node:readline');

const BRACKETS = { '(': ')', '[': ']', '{': '}' };
const OPEN = new Set(Object.keys(BRACKETS));
const CLOSE = new Set(Object.values(BRACKETS));

function checkLine(line) {
  const stack = [];
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (OPEN.has(ch)) {
      stack.push(ch);
    } else if (CLOSE.has(ch)) {
      if (stack.length === 0) return false;
      const top = stack[stack.length - 1];
      if (BRACKETS[top] !== ch) return false;
      stack.pop();
    }
  }
  return stack.length === 0;
}

async function main() {
  const inputPath = process.argv[2];
  let rl;
  if (inputPath) {
    rl = createInterface({ input: createReadStream(inputPath) });
  } else {
    rl = createInterface({ input: process.stdin });
  }
  try {
    for await (const line of rl) {
      console.log(checkLine(line) ? 'true' : 'false');
    }
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
}
main();
