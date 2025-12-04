// dialog boxess in js alert confirm prompt

alert("Worning") // alert kisi bhi web mei koi worning or other notice k leye use hota hei and es ko kisi bhi btn par click functionality ko sahi se run hwa ya nahi check karne k leye use keya jata hei Purpose Sirf ek message dikhana ok ka btn hota hei and return value nahi hota kuch bhi return nahi hota undefind User ko simple info dena ya warning dikhana
alert("Welcome to my website!"); // ye jab first time koi web site pe visit kare or reload ho tu ye massage show hota hei ek short term execution pupop jo k mostly ase website mei hota hei jis mei users se privacy or un ko ek tarah se batane k leye k ya tu pupop normal hota hei or ya tu tuda strict hota hei owner rules k hisab se



 confirm("Are you 18+") // es mei basicaly conform karta hei k kya aap es web site mei enter ho rahe ho Yes or No ka answer type karna hota hei ye bhi alert ka hi part hei but os se differnt hei User se yes/no type choice lena btns OK aur Cancel dono hote hain return value user pe depended hei means k agar o yes pe click kare tu true return hota hei and agar no pe click kare tu false return hota hei and use case ye hei k Jab aap user se puchna chahe ke wo agree karta hai ya nahi EXAMPLE 
 let isSure = confirm("Are you sure you want to delete?");
if (isSure) {
  console.log("Deleted!");
} else {
  console.log("Canceled!");
}
// es setuation mei agar user No ko click kare tu false return ho jaega jis ki value hei Canceled! and agar Yes pe click kare tu return value true means Deleted!

prompt("How old are you") // es mei basicly user se question k mutabik ans lena means k user se input lena agar user only ok kare bina kuch input deye wahi string return hota hei jo question hei agar kuch input dal k ok kare tu osi question k neche user ki value return ho jati hei agar cancel kare tu return mei null return ho jata hei undefined use case ye hei k user ki name email password ya koi bhi information lene k leye ye bhi confrom type ka hi hei ek tarah se not just similer but some cases mei means k os k question mei hi ans hota hei user only yes or no kare ye option hoty hei and es mei question ka ans type kar k ok or cancel karne ka option hoty hei 
let name = prompt("What is your name?");
if (name) {
  alert("Hello " + name);
} else {
  alert("No name entered!");//es mei input mei apna name type karne k baad ok karne pe name define ho jata hei means k value return ho jata hei jo name hei and agar koi value input na kar k direct cancel kare tu ek alert aega jis mei no name entered! k user nei koi name nahi deya 
}

//  In short form 
alert() //→ Sirf message show karta hai.

confirm() //→ User se yes/no type decision leta hai.

prompt() //→ User se text input leta hai.