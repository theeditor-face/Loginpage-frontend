const API="https://loginpage-backend-ldsu.onrender.com"

function register(){

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

fetch(API+"/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name:name,
email:email,
password:password
})

})
.then(res=>res.json())
.then(data=>{

window.location="login.html"

})

}

function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

fetch(API+"/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email:email,
password:password
})

})
.then(res=>res.json())

.then(data=>{

if(data.status==="success"){

window.location="dashboard.html"

}

else{

let p=document.getElementById("popup")

p.style.display="block"

setTimeout(()=>{
p.style.display="none"
},2000)

}

})

}

function gotoLogin(){

window.location="login.html"

}
