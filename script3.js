// const change = () =>{
//     let display=document.getElementById("display")
// display.innerHTML="Adios"

// display.style.color="white"
// display.style.background="black"
// }

// const changecolor = () =>{
//     let display=document.getElementById("display")
//     display.style.backgroundColor="black";
// }

// #ffffff
//0-f(16)
//#9b725b

const colorcodes=[0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f']
const changecolor = () =>{
    let display=document.getElementById('display');
    let code=document.getElementById("code")
    let randColor = "#"

    for(let index=0; index<6;index++){
   
     let randNumber = Math.floor(Math.random()*16)
     randColor+=colorcodes[randNumber];
    }
    code.innerText=randColor;
    display.style.backgroundColor=randColor;
    code.style.color=randColor;
}
