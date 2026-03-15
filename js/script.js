function validateForm(){

let nama=document.getElementById("nama").value;
let email=document.getElementById("email").value;
let pesan=document.getElementById("pesan").value;

if(nama=="" || email=="" || pesan==""){
alert("Semua data harus diisi!");
return false;
}

alert("Pesan berhasil dikirim!");
return true;

}


let topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.body.scrollTop>200 || document.documentElement.scrollTop>200){
topBtn.style.display="block";
}else{
topBtn.style.display="none";
}

}

function topFunction(){
document.body.scrollTop=0;
document.documentElement.scrollTop=0;
}