let a=8;
let b=99;
a++;
console.log(a);
++b;
console.log(b);
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a%b);
console.log(a/b);
console.log(a**b);
//strict comparison opertator(type+value)
console.log(1==='1');
console.log(1===true);
//loose comparison operator(value)
console.log(1==true);
console.log(1=='1');


/////
//falsy
// undefined
// null
// NaN
// false
// ''
// 0

let userColor = undefined;
let defaultColor = 'blue';
let currentColor = userColor || defaultColor;
console.log(currentColor);


let name1='test1';
let name2 = 'test2';
let temp=null;
temp=name1;
name1=name2;
name2=temp;
console.log(name1);
console.log(name2);