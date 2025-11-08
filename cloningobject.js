const circle = {
    radius:1,
    drwa(){
        console.log("draw");
    }
}

const newobj = Object.assign({},circle);///can combine multiple objects into single object
console.log(newobj);
const another = {...circle};//spread operator
console.log(another);