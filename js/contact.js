/*=========================================
      KidVerse Contact System
      Developed by AISHWARYA K
      SEA College of Engineering
=========================================*/

const contactForm = document.getElementById("contactForm");
const popup = document.getElementById("contactPopup");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

const name =
document.getElementById("name").value.trim();

const email =
document.getElementById("email").value.trim();

const phone =
document.getElementById("phone").value.trim();

const subject =
document.getElementById("subject").value.trim();

const message =
document.getElementById("message").value.trim();

if(
name==""||
email==""||
phone==""||
subject==""||
message==""
){

alert("Please fill all fields.");

return;

}

if(phone.length!=10){

alert("Phone number should contain 10 digits.");

return;

}

const enquiry={

id:"MSG"+Date.now(),

name,

email,

phone,

subject,

message,

date:new Date().toLocaleString()

};

let enquiries=
JSON.parse(localStorage.getItem("enquiries"))||[];

enquiries.push(enquiry);

localStorage.setItem(

"enquiries",

JSON.stringify(enquiries)

);

popup.style.display="flex";

contactForm.reset();

});

}

/*=========================================
        CLOSE POPUP
=========================================*/

function closeContactPopup(){

document.getElementById("contactPopup").style.display="none";

}

/*=========================================
        NEWSLETTER
=========================================*/

const newsletterForm=
document.getElementById("newsletterForm");

if(newsletterForm){

newsletterForm.addEventListener("submit",function(e){

e.preventDefault();

const email=

document.getElementById("newsletterEmail").value;

let subscribers=

JSON.parse(

localStorage.getItem("subscribers")

)||[];

subscribers.push({

email,

date:new Date().toLocaleDateString()

});

localStorage.setItem(

"subscribers",

JSON.stringify(subscribers)

);

alert("Thank you for subscribing!");

newsletterForm.reset();

});

}
/*=========================================
        SEARCH ENQUIRY
=========================================*/

function searchEnquiry(id){

    const enquiries =
    JSON.parse(localStorage.getItem("enquiries")) || [];

    const enquiry = enquiries.find(

        e => e.id === id

    );

    if(enquiry){

        console.table(enquiry);

        return enquiry;

    }

    alert("Enquiry not found.");

    return null;

}

/*=========================================
        DELETE ENQUIRY
=========================================*/

function deleteEnquiry(id){

    let enquiries =
    JSON.parse(localStorage.getItem("enquiries")) || [];

    enquiries = enquiries.filter(

        e => e.id !== id

    );

    localStorage.setItem(

        "enquiries",

        JSON.stringify(enquiries)

    );

    alert("Enquiry deleted successfully.");

}

/*=========================================
        TOTAL ENQUIRIES
=========================================*/

function totalEnquiries(){

    const enquiries =
    JSON.parse(localStorage.getItem("enquiries")) || [];

    return enquiries.length;

}

console.log(

    "Total Enquiries:",

    totalEnquiries()

);
/*=========================================
        EXPORT ENQUIRIES
=========================================*/

function exportEnquiries(){

    const enquiries =
    JSON.parse(localStorage.getItem("enquiries")) || [];

    const blob = new Blob(

        [JSON.stringify(enquiries, null, 2)],

        {

            type:"application/json"

        }

    );

    const url =
    URL.createObjectURL(blob);

    const a =
    document.createElement("a");

    a.href = url;

    a.download = "KidVerse_Enquiries.json";

    a.click();

    URL.revokeObjectURL(url);

}

/*=========================================
        SHOW ALL ENQUIRIES
=========================================*/

function showEnquiries(){

    const enquiries =
    JSON.parse(localStorage.getItem("enquiries")) || [];

    console.table(enquiries);

}

/*=========================================
        PRINT ENQUIRY
=========================================*/

function printEnquiry(id){

    const enquiry = searchEnquiry(id);

    if(!enquiry) return;

    const win = window.open("", "_blank");

    win.document.write(`
        <html>
        <head>
            <title>Enquiry</title>
        </head>
        <body style="font-family:Arial;padding:30px;">
            <h2>KidVerse Play School</h2>
            <hr>
            <p><strong>ID:</strong> ${enquiry.id}</p>
            <p><strong>Name:</strong> ${enquiry.name}</p>
            <p><strong>Email:</strong> ${enquiry.email}</p>
            <p><strong>Phone:</strong> ${enquiry.phone}</p>
            <p><strong>Subject:</strong> ${enquiry.subject}</p>
            <p><strong>Message:</strong> ${enquiry.message}</p>
            <p><strong>Date:</strong> ${enquiry.date}</p>
        </body>
        </html>
    `);

    win.document.close();

    win.print();

}

/*=========================================
        PAGE READY
=========================================*/

window.addEventListener("load", () => {

    console.log("KidVerse Contact Module Loaded");

});