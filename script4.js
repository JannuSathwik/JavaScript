const validateForm=(event)=>{
     event.preventDefault()
let usermsg = document.getElementById("usermessage")
let passmsg=document.getElementById("passmessage")

let Username=event.target.Username
let Password=event.target.Password

if(Username.value===""){
    usermsg.innerHTML="please enter username"
    Username.style.borderColor="red"
}
if(Password.value===""){
    passmsg.innerHTML="please enter password"
    Password.style.borderColor="red"
}

}