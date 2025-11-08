// sampleobj={
//     position:{
//         x:1,
//         y:1
//     },
//     radious:4,
//     draw:function()
//     {
//         console.log("drawing");
//     } 
// }
// sampleobj.draw();
// factory function naming should be camelcase
// function createCircle(radious)
// {
//     return{
//     radious:radious,
//     draw:function()
//     {
//         console.log("drawing");
//     } 
// }
// }

// let circleobj=createcircle(5);
// circleobj.draw();
// factory function naming should be camelcase
function createCircle(radious)
{
    return{
    radious,
    draw()
    {
        console.log("drawing");
    } 
}
}
// let circleobj=createCircle(5);
// circleobj.draw();

function Circle(radious)
{
    this.radious=radious;
    this.draw=function()
    {
        console.log("drawing");
    }
}

let circleobj2 = new Circle(1);
circleobj2.draw();

delete circleobj2.draw;
delete circleobj2.radious;
circleobj2.breeee="breeee";
console.log(circleobj2);
console.log(circleobj2.constructor)


let c2 =  createCircle(69);
console.log(c2.constructor);