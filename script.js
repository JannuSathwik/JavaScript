console.log("Jannu Sathwik");

var a=10
var b="10"

//equality value same
if(a==b){
    console.log("yes");
}
else{
    console.log("no");
}

//strict equality datatype and value both should be same
if(a===b){
    console.log("buchi");
}
else{
    console.log("babu");
}
//for loop
// for(var i=1;i<=10;i++){
//    console.log(i+" ");
// }
//while
// while(a>0){
//      console.log(a);
//      a--;
// }

// Array
var data=[18, 248.0,"binnu",true]
 for(var index=0;index<data.length;index++){
     console.log(data[index])
 }
//  push add element last
//  data.push(17)
//  console.log(data)
//  pop remove last elememt
//  data.pop()
//  console.log(data)
//  shiftremove first elemnet
//  data.shift()
//  console.log(data)
//  unshift add to first element
//  data.unshift("RCB")
//  console.log(data)
//  slice range(start(included),end(excluded))
//  console.log(data.slice(0,3))

// var data1=[200,300,400,100]
// var data2=[600,700,800,900]

//  var newdata=[10,...data1,100,...data2]
//  console.log(newdata)


//Json
//  let mydata={
//     id:101,
//     name:"jannu",
//     location:"warangal"
//  }
//  console.log(mydata);


//Array JSON(Java Script object Notaion)
let userData=[
    {
        id:101,
        name:"Binnu"
    },
    {
        id:102,
        name:"Sathwik"
    }

]
console.log(userData[0].name)