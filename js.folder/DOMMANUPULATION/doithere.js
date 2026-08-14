// getElementById - fastest , used only for unique Id
const title = document.getElementById("main-title");
console.log("getElementById result:",title);
console.log("it's title:", title.textContent);


// querySelector - one Element,anyreal csss selector
const firstintro = document.querySelector(".intro");
console.log("\nquerySelector('.intro') - only the first match",
    firstintro.textContent,
)

// const title2 = document.querySelector("#main-tilte");
// console.log("\nquerySelector(main-title) - welcome to the playground ",
//     title2.textContent,
// )


const Allintros = document.querySelectorAll(".intro");
console.log("\nquerySelortorAll(.intro)", Allintros);
Allintros.forEach((p, index) =>{
    console.log(` intro ${index}:`, p.textContent)
});

const allfruit = document.querySelectorAll("#fruit-list li");
console.log("\nquerySelectorAll(#fruit-list)", allfruit);
allfruit.forEach((p, index) =>{
    console.log(`fruit: ${index}`, p.textContent)
});