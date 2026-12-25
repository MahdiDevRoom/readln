import Readln from '../src';

const reader = Readln.createReader('> ');

reader.on('line', (line) => {
  console.log('Received:', line);

  if (line === 'admin') {
    reader.setPrompt('admin> ');
  }

  if (line === 'exit') {
    reader.close();
  }
});

reader.on('close', () => {
  console.log('Reader closed!');
});