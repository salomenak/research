let message = 'hello'
message = 123456;
console.log(message)

let n = 123
n= 12.345;
console.log(n)

console.log(1/0); // infinity


//NaN
console.log('not a number' / 2);
console.log( NaN + 1 );
console.log( 3 * NaN );
console.log( "not a number" / 2 - 1 );

// the "n" at the end means it's a BigInt
const bigInt = 1234567890123456789012345678901234567890n;


let str = "Hello";
let str2 = 'Single quotes are ok too';
let phrase = `can embed another ${str}`;


let name = "John";

// embed a variable
console.log( `Hello, ${name}!` ); // Hello, John!

// embed an expression
console.log( `the result is ${1 + 2}` ); // the result is 3

console.log( "the result is ${1 + 2}" ); // the result is ${1 + 2} (double quotes do nothing)


let isGreater = 4 > 1;
console.log( isGreater ); // true (the comparison result is "yes")

let age;
console.log(age); // shows "undefined"

console.log(typeof undefined) // "undefined"
console.log(typeof 0) // "number"
console.log(typeof 10n) // "bigint"
console.log(typeof true )// "boolean"
console.log(typeof "foo") // "string"
console.log(typeof Symbol("id")) // "symbol"
console.log(typeof Math )// "object"
console.log(typeof null )// "object"


let value = true;
console.log(typeof value); // boolean

value = String(value); // now value is a string "true"
console.log(typeof value); // string


console.log( "6" / "2" ); // 3, strings are converted to numbers

let str1 = "123";
console.log(typeof str1); // string

let num = Number(str1); // becomes a number 123
console.log(typeof num); // number


let age1 = Number("an arbitrary string instead of a number");
console.log(age1); // NaN, conversion failed

console.log( Number("   123   ") ); // 123
console.log( Number("123z") );  // NaN (error reading a number at "z")
console.log( Number(true) );  // 1
console.log( Number(false) ); // 0

let x = 1;
x = -x;
console.log( x ); // -1, unary negation was applied

let x2 = 1, y = 3;
console.log( y - x2 ); // 2, binary minus subtracts values

console.log( 5 % 2 ); // 1, the remainder of 5 divided by 2
console.log( 2 ** 2 ); // 2² = 4
console.log( 4 ** (1/2) ); // 2 (power of 1/2 is the same as a square root)

let s = "my" + "string";
console.log(s); // mystring

console.log( '1' + 2 ); // "12"
console.log( 2 + '1' ); // "21"
console.log(2 + 2 + '1' ); // "41" and not "221"

console.log( 6 - '2' ); // 4, converts '2' to a number
console.log( '6' / '2' ); // 3, converts both operands to numbers

let apples = "2";
let oranges = "3";
console.log( apples + oranges ); // "23", the binary plus concatenates strings

let apple = "2";
let orange = "3";
// both values converted to numbers before the binary plus
console.log( +apple + +orange ); // 5

console.log( 2 > 1 );  // true (correct)
console.log( 2 == 1 ); // false (wrong)
console.log( 2 != 1 ); // true (correct)

console.log( 'Z' > 'A' ); // true

console.log( '2' > 1 ); // true, string '2' becomes a number 2
console.log( '01' == 1 ); // true, string '01' becomes a number 1

console.log( null > 0 );  // false
console.log( null == 0 ); // false
console.log( null >= 0 ); // true


console.log( undefined > 0 ); // false
console.log( undefined < 0 );// false
console.log( undefined == 0 ); // false