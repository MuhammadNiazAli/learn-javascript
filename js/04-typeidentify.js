// datatypes conversion and confusion 
//example hamare paas ek variable hei num jis ki value hei 10 ab hum ko os ki type maloom karna hei k number hei or string ya koi aur type hei so hum likhengy for example
let num = 10
console.log(typeof (num)) // es ki type number hei 

// ab dosra setuation hei ye 
let clock = "10"
console.log(typeof clock)// es ki type hai string because ye en dubble qurds mei hei es leye es ka type hamesha string rahega lekin hum es ko number mei convert kar sakty hei and es mei jo bhi value aega chahe number ho ya jo bhi o string hi hoga For exapmle "" \

// number ki case mei 2+2 = 4 string ki case mei 2+2 = 2+2 or "2"+"2"=22

//ek tarika ye hei ye o tarika hei jis se kisi bhi string value ko agar number hei lekin string mei hei tu os ko number mei kese convert kare ye method use hota hei
let gitNum = 20 //ye abhi number hei type bhi number hei and hei bhi number hi 
let convertNum = Number(gitNum) // es line mei jo Number likha hei green color mei wahi part string ko number banata hei
console.log(typeof convertNum)// type hei number 
console.log(convertNum) // direct define 20 which is number means k koi faraq nahi number hi hei lekin agar ye string ki case mei check kare tu ye string ko number mei convert kar dega 

// For example
let cat = "33" // ye string hi rahega 
let catType = Number(cat)  // ab ye number mei convert ho gaya hei 
console.log(cat) // 33 asal mei ye number nahi string hei but javascript os ko convert kar raha hei number mei because hum nei jo Number add keya hei and os k baad cat jis ki value string ki form mei hei os ko print keya tu ye js es ko Number mei convert kar dega agar type dekhe tu
//For example
let cat2 = "33"
let catType2 = Number(cat)  
console.log(typeof cat)// type hei string lekin kya hoa hum nei add keya hei Number es leye value number mei convert ho gaya 

// means k jab hum first variable define karty hei agar tu os ki type string hei "23" jo k hame pata hei k ye string value hei but pir bhi tu hom os variable ka name console mei lekhengy and os se pehle typeof like console.log(typeof variableName) ya agar hum chahty hei k es string mei jo number hei os ko asal number mei convert kare tu os k leye hame os ko ek new variable mei store karna hoga and os se pehle Number likhna hoga jese hamare paas ek number hei lekin string mei hei jo k string value hei like / let car = "10" / es mei 10 sting hei es ko number mei convert karne k keye es ke variable name jo k car hei os ko hum new variable ke end mei store karngy like / let carNum = Number(car) / ab agar es ko print kare jese console.log(carNum) jo new variable hei os ka name tu ye 10 dekhaega because ye ab number ban gaya hei lekin agar es ki type ko dekhe tu ye string hei jese console.log(typeof cat) string hei agar os new ki type dekhe console.log(typeof carNum) es ki type hei number

// agar hum "33" jo k string hei os ko number mei convert kare tu 33 means number 
// and agar string mei number bhi ho and os numbers k saat texts bhi "40abcd" agar es ko number mei convert karoge tu aega NaN means not a number 
//true karoge tu value 1 aega false karoge tu value 0 aega 

// ab esi tarah es k aur bhi types hote hei convert karne k leye ek Number hei ek String hei ek Boolean hei and more bhi types hei jo k datatypes hei o sab use hoty hei convert karne k leye and types ko dekhne k leye 

// for example hum boolean ko dekhty hei k kya value ata hei 
let boolean  = 10
let newboolean = Boolean(boolean)
console.log(newboolean) // value true hei
console.log(typeof newboolean)// type boolean hei
//yahi agar hum String ya koi aur data type k saat dekhe tu bhi same aega