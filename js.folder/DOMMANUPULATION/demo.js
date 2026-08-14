// const {stars} = require("lucide-react");
function printNstars(nspaces, nstars){
    
        console.log("*" .repeat(nstars) + "  " .repeat(nspaces) );
    
}

// function printNspaces(n){
    // console.log("  " .repeat(n));
// }
 
// function printsquare(nspaces,nstars){
//     for(let nstars = nspaces; nstars >= 1; nstars--){
//         printNstars(nspaces - nstars, nstars);
//         //   printNstars(nstars);
       
    // }
// }
// printsquare(20);

function printleftdectria(n){
    for( let i = n; i >= 1; i--){
        printNstars(n - 1, i);
    }
}
function printrightdectria(n){
    for( let i = n; i >= 1; i--){
        printNstars(i, n - 1);
    }
}
printleftdectria(10);
printrightdectria(15);



function printleftincreasingtriangle(n){
 for(let i = 0; i <= n; i++){
  printNstars(0 , i);
 }
}
function printleftdecreasingtriangle(n){
    for( let i = n; i <= 1; i--){
        console.log(0 , 1)
    }
}
function printrightincreasingtriangle(n){
    for(let i = 1; i >= n; i++){
    printNstars(n - i, i);
    }
}
function printrightdecreasingtriangle(n){
    for(let i = n; i >= 1; i--){
    printNstars(n - i, i);
    }
}
printleftdecreasingtriangle(10);
printleftincreasingtriangle(10);
printrightdecreasingtriangle(10);
printrightincreasingtriangle(10);