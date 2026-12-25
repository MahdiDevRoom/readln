# readln

A lightweight line input library for Node.js, written in TypeScript.

## Installation

**Bun**
```bash
bun add github:MahdiDevRoom/readln
```

**Npm**
```bash
npm install github:MahdiDevRoom/readln
```

## Usage

### Read a single line

```ts
import Readln from 'readln';

const line = await Readln.read('Name: ');

console.log(line);
```

### Continuous reading

```ts
import Readln from 'readln';

const reader = Readln.createReader('> ');

reader.on('line', (line) => {
  console.log('Received:', line);

  if (line === 'exit') reader.close();
});

reader.on('close', () => {
  console.log('Reader closed!');
});
```

### Dynamic prompt

```ts
reader.setPrompt('admin> ');
reader.prompt();
```
