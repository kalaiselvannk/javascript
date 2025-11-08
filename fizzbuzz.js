function fizbuz(x)
{
    if (typeof x !== "number")
    {
        return "Not a number"
    }
    else
    {
        let result=''
        if(x%3===0)
        result+='Fizz';
        if(x%5 === 0)
        result+='Buzz';
        if(result === '')
        return x;
        return result

    }
}
console.log(fizbuz(3));
console.log(fizbuz(5));
console.log(fizbuz(15));
console.log((fizbuz(11)));
console.log(fizbuz("dkhd"));