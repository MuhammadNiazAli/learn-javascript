// Variables in js var let const 

let apple = "apple" //ye ho sakta hei
let apple = "banana" //ye re declare nahi ho sakta reason ye hei k let ki case mei ek jese name wale variable nahi add kar sakty os k elawa ye block scope hota hei
apple = "banana" //ye ho sakta reassign kar sakty hai

//let mei block scope se matlab hei for example
if(true){
    let apple = "apple"
    console.log(apple) // yaha par ye define ho sakta hei because ye block k andar hei 
}
console.log(apple) // yaha par define nahi ho sakta because ye block k bahir hei

var banana = 10 // ye re declare bhi ho sakta hei and direct bhi define ho sakta hei like 3rd example banana = 20 because es ki har ek jese name wale variable var k case mei value overite hoti hei means k pehle 10 ta pir 12 ho gaya pir 10 and ye global variable hei means k jese let ki case mei scope k andar hi define hota hei jo curly brasis hei { console.log(variable name) } and bahir define nahi hota let ki case mei lekin var mei asa nahi hota ye kahi pe bhi define ho sakta hei lekin var risky hei and ye old javascript mei hota ta abhi bhi hei but koi use nahi karta rarely use hota hei other wise let const use hoty hei const constant variable hota hei for example jese k kisi user ki id os ko hum change nahi kar sakty har ek k leye random hota hei for example
var banana = 12
banana = 20

const userId = 338456 // ye ho ho sakta hei
const userId = 143253 // ye nahi ho sakta bilkol nahi
userId = 11234235 // ye bhi nahi now allowed in const and const bhi let like block scope hei jo k curly brases mei define hota 

//Overall matlab ye hei k js mei kisi bhi data ko store karne k teen tariky hoty hei var jo k old javascript ka part hei ES6 jo js ka new version hei jo k 2015 mei aya hei version 6  os mei let and const hei and mostly use hoty hei and var rarely use hota hei balky use hi nahi hota because os mei kuch issues hai Function scoped block ignore kar deta hai, isiliye risky hai jis ki waja se feature mei bugs aty hei samajne wali baat ye hei k let ko data store k leye use keya jata hei and const jo k constant variable hei o bhi deta store karta hai and primitive values (string, number, boolean) change nahi kar sakte lekin objects arrays ke andar ki values modify kar sakte ho kyunki unki reference constant hai andar ka data change ho sakta hai.

// var ka example 
var x = 10
var x = 20  //  allowed (overwrite)
x = 30      //  allowed

if (true) {
  var x = 40
  console.log(x) //  40
}

console.log(x) //  40 (andar wala overwrite kar gaya bahar wale ko bhi)


// let ka example
const userId = 338456
// const userId = 12345   redeclare not allowed
// userId = 55555         reassign not allowed

if (true) {
  const userId = 77777
  console.log(userId) //  77777 (andar ka alag hai)
}

console.log(userId) //  338456 (bahar ka alag hai)


// const ka exaple 
const user = { name: "Niaz", age: 25 }
user.age = 26   // allowed
console.log(user) // { name: "Niaz", age: 26 }

user = { name: "Ali" } //  reassign not allowed


// in the short form of variable understanding
// var abc = 123  
// var abc = "1b3" redeclare yes
// abc = 899       reassign yes
// var ko aap redeclare and reassign kar sakty ho and es ko kisi bhi jaga define keya ja sakta hei because this is global scope variable ek tarah se function scope variable

// let abc = 123
// let abc = "1b3" redeclare Not allowed
// abc = 899       reassign yes
// let ko aap redeclare nahi kar sakty lekin reassign kar sakty ho and let block scope hei es ko curly brasis {} k bahir define nahi keya ja sata 

// const abc = 123
// const abc = "1b3"  redeclare Not allowed
// abc = 899          reassign Not allowed
// const ko aap na tu redeclare kar sakty ho na os ki value ko reassign kar sakty ho ye constant variable hei es ko change nahi keya ja sakta and es ko bhi curly brasis {} k andar define keya jata hei ye bhi block scope hei
