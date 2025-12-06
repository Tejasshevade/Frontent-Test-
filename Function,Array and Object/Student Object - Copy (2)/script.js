// map()

let numbers = [1,2,3,4];
let doubledArray = numbers.map(num => num * 2);
console.log("Map:",doubledArray);

// filter()

let numbers1 = [1,2,3,4];
let filtered = numbers1.filter(num => num>2);
console.log( "Filter:",filtered);

// reduce()

let numbers2 = [10,20,30,40];
 let reduced = numbers2.reduce((acc,val) => acc + val );
 console.log( "Reduce:",reduced);
 

