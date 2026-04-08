const num = 12;
console.log("Type of num = ", typeof num);

const str = 'Hello, World!';
console.log("Type of str = ", typeof str);

const bool = true;
console.log("Type of bool = ", typeof bool);

const arr = [1, 2, 3, 4, 5];
const arr2 = ['a', 'b', 'c', 123, true, null, undefined, { key: 'value' }, [1, 2, 3]];
console.log("Type of arr = ", typeof arr);
console.log("Type of arr2 = ", typeof arr2);

const obj = {   name: 'Alice',
  age: 30,
  city: 'New York',
};
console.log("Type of obj = ", typeof obj);
const func = (x) => x * 2;
console.log("Type of func = ", typeof func);

const bigInt = 1234567890123456789012345678901234567890n;
console.log("Type of bigInt = ", typeof bigInt);

const symbol = Symbol('unique');
console.log("Type of symbol = ", typeof symbol);

const nullValue = null;
console.log("Type of nullValue = ", typeof nullValue);

const undefinedValue = undefined;
console.log("Type of undefinedValue = ", typeof undefinedValue);


