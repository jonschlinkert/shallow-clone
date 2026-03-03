/**
 * Creates a shallow clone of any JavaScript value.
 *
 * @example
 * import clone from 'shallow-clone';
 *
 * // Clone an object
 * const obj = { a: 1, b: { c: 2 } };
 * const cloned = clone(obj);
 * // cloned = { a: 1, b: { c: 2 } }
 * // Note: nested objects are NOT cloned (shallow clone)
 *
 * // Clone an array
 * const arr = [1, 2, 3];
 * const arrClone = clone(arr);
 *
 * // Clone a date
 * const date = new Date();
 * const dateClone = clone(date);
 *
 * // Clone a map
 * const map = new Map([['a', 1]]);
 * const mapClone = clone(map);
 *
 * // Clone a set
 * const set = new Set([1, 2, 3]);
 * const setClone = clone(set);
 *
 * // Clone a regexp
 * const regex = /test/gi;
 * const regexClone = clone(regex);
 *
 * // Clone typed arrays
 * const typedArray = new Uint8Array([1, 2, 3]);
 * const typedArrayClone = clone(typedArray);
 *
 * // Clone buffer (Node.js)
 * const buffer = Buffer.from('hello');
 * const bufferClone = clone(buffer);
 */
declare function clone<T>(value: T): T;
export default clone;
