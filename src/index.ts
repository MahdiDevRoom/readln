/**
 * @name readln
 * @version 1.0.0
 * @author MahdiDevRoom
 * @license MIT
 * @see http://github.com/mahdiDevRoom/readln
 */

import { stdin, stdout } from 'node:process';
import { createInterface } from 'node:readline';
import { EventEmitter } from 'node:events';

export default class Readln {
  static version = '1.0.0';

  static #emitter = new EventEmitter();
  static #reader?: ReturnType<typeof createInterface>;

  static #start(prompt = '') {
    stdin.resume();

    Readln.#reader = createInterface({
      input: stdin,
      output: stdout,
      terminal: stdin.isTTY,
      prompt,
    });
  }

  static #restore() {
    const reader = Readln.#reader;

    Readln.#reader = undefined;
    reader?.close();

    stdin.pause();
  }

  static read(prompt = ''): Promise<string> {
    Readln.#start(prompt);

    return new Promise((resolve) => {
      Readln.#reader!.question(prompt, (answer) => {
        Readln.#restore();
        resolve(answer);
      });
    });
  }

  static createReader(prompt = '') {
    Readln.#start(prompt);

    let closed = false;

    const reader = Readln.#reader!;

    reader.on('line', (line) => {
      Readln.#emitter.emit('line', line);
      if (!closed) reader.prompt();
    });

    reader.on('close', () => {
      if (closed) return;

      closed = true;
      Readln.#reader = undefined;

      stdin.pause();

      Readln.#emitter.emit('close');
      Readln.#emitter.removeAllListeners();
    });

    reader.prompt();

    return {
      on: Readln.#emitter.on.bind(Readln.#emitter),
      once: Readln.#emitter.once.bind(Readln.#emitter),
      off: Readln.#emitter.off.bind(Readln.#emitter),

      setPrompt: (prompt: string) => reader.setPrompt(prompt),
      prompt: () => reader.prompt(),

      close: () => {
        if (closed) return;
        reader.close();
      },
    };
  }
}