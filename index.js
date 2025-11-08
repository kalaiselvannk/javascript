let _name="hello world"
console.log(_name);
const interestrate=0.8
console.log("interestrate : "+(interestrate*100));

let _strexampl="abcd";
console.log(typeof _strexampl);//type is string
let _number =98;
console.log(typeof _number);//type is number
let _bool = true;
console.log(typeof _bool);//type is boolean
let _emptval = undefined;
console.log(typeof _emptval);//type is undefined
let _nullval = null;
console.log(typeof _nullval);//typ is object
let person = {
    pname :_name,
    age : _number, 
}
console.log(person);
console.log(person.age);
console.log(person['age']);

let samplearray = ['hi','hellow',66]
console.log(samplearray);
console.log(samplearray.length);

function myfunc(variable1)
{
    console.log(variable1);
}