let fruits =  ["Apple", "Banana", "Mango"];
console.log(fruits);

let Numbers = [1,2,3,4,5,6]
console.log(Numbers[1])
// push
fruits.push("pomegranate")
console.log(fruits);
// pop
fruits.pop()
console.log(fruits)
// shift
fruits.shift();
console.log(fruits)
// unshift
fruits.unshift("Orange");
console.log(fruits);
// concat
veg = ["Beetroot","Carrot","Brinjal"]
let merge = fruits.concat(veg);
console.log(merge)

merge.push("Bitterguard")
console.log(merge);

// Join
console.log(merge.join(","));
// slice
console.log(merge.slice(2,7).join(",")) 
// splice
merge.splice(2,2,"Grapes")
console.log(merge)
// foreach
merge.forEach(m =>  console.log(m));