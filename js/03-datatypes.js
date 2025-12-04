// data types in js primitive and non primitive 
//  first primitive data types ye total 7 datatypes hei 1 String 2 Number 3 Boolean 4 Null 5 Undefined 6 BigInt 7 Symbol
let name = "Niaz" //ye String hei
let age = 21 // ye Number hei
 true or false // ye boolean hei
 null // ye null hei empty value
 undefined // ye undefined hei means k koi value nahi mila 
 BigInt // ye BigInt hei buhut bade amount mei agar koi number ho os k leye use hota hei 
 Symbol // ye symbol hei unique identifier id banane k leye unique id 

//  second non primitive data types ye total 3 hei 1 object 2 array 3 function 
Object {name : "Niaz" , age : 21} // ye object hei 
Array [10,12,13,"apple","banana"] // ye array hei
function run(){} // ye function hei es ka ek aur new version bhi hei jo k hei arrow function basicaly ye jo functions es ko kehty hei fatarrow function arrow function kuch ase hota hei
()=>{} // ye arrow function hei es mei ek aur method hota hei jo k hei call method ye basicly kisi function ko call karne k leye use hota hei function name and os k agy () for example

function baba(){
    let name = "baba"
    console.log(name)// ab ye variable ek function k andar hei means k ye block scope hei lekin ye define tub hoga hab hum es function ko call karengy like ye 
}
baba() // <- ye call mathod hei 

// main different ye hei k en ko data store and mainpulate karne k leye use keya jata hei har deta types ka apna purpose hei jese string mei text store hota hei number mei calculation boolean if else true false Object mei user data like name age and even more things array mei multiple values store hote hei numbers bhi and string bhi lika apple banana and function code ko reuse karne k leye use hota hei BigInt mei large number data store karne k leye Symbol mei unique id store or banane k leye null ki tu koi value nahi empty hei completly and undifined ka basicly value hei bhi and nahi bhi beech mei kahi atka hwa hei empty hei ye bhi 

// jo primitive datatypes hei o directly value ko hold karte hain aur immutable hote hain badal nahi sakte
//  and jo non primitive datatypes hei Ye reference address ke zariye store hote hain and Data ko store aur manipulate karne ke liye use hoty hei en ko badla ja sakta hei