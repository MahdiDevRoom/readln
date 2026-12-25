import { EventEmitter } from 'node:events';
export default class Readln {
    #private;
    static version: string;
    static read(prompt?: string): Promise<string>;
    static createReader(prompt?: string): {
        on: <E extends string | symbol>(eventName: string | symbol, listener: (...args: any[]) => void) => EventEmitter<any>;
        once: <E extends string | symbol>(eventName: string | symbol, listener: (...args: any[]) => void) => EventEmitter<any>;
        off: <E extends string | symbol>(eventName: string | symbol, listener: (...args: any[]) => void) => EventEmitter<any>;
        setPrompt: (prompt: string) => void;
        prompt: () => void;
        close: () => void;
    };
}
