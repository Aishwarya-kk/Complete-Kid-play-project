/* ==========================================
   KIDVERSE TEACHER PORTAL JS
========================================== */


document.addEventListener("DOMContentLoaded",()=>{


const form = document.querySelector("form");



if(form){


form.addEventListener("submit",(e)=>{


e.preventDefault();



let name =
document.querySelector('input[placeholder="Enter your name"]').value;


let email =
document.querySelector('input[placeholder="Enter email"]').value;



let phone =
document.querySelector('input[placeholder="Mobile number"]').value;



if(
name==="" ||
email==="" ||
phone===""

){


alert("Please fill all required details");


return;


}





alert(
"🎉 Application Submitted Successfully!\n\nThank you "+name+" for applying to KidVerse."
);



form.reset();



});


}





// Apply Now Button Scroll


const applyBtn =
document.querySelector(".teacher-hero button");



if(applyBtn){


applyBtn.addEventListener("click",()=>{


document.querySelector(".application-box")
.scrollIntoView({

behavior:"smooth"

});


});


}



});