// ==================================================
// KIDVERSE AI CHATBOT
// ==================================================



const chatBtn = document.getElementById("chatBtn");

const chatBox = document.getElementById("chatBox");

const closeChat = document.getElementById("closeChat");

const sendBtn = document.getElementById("sendBtn");

const userMessage = document.getElementById("userMessage");

const chatBody = document.getElementById("chatBody");




// ================= OPEN CHAT =================


if(chatBtn && chatBox){


chatBtn.addEventListener("click",()=>{


chatBox.style.display="block";


});


}






// ================= CLOSE CHAT =================



if(closeChat && chatBox){


closeChat.addEventListener("click",()=>{


chatBox.style.display="none";


});


}






// ================= SEND MESSAGE =================



function sendMessage(){



let message = userMessage.value.trim();



if(message===""){

return;

}





// Show user message


chatBody.innerHTML += `


<div class="user-message">

${message}

</div>


`;





userMessage.value="";





let reply="";



let text = message.toLowerCase();





// AI RESPONSES



if(text.includes("admission")){


reply = `

🎒 <b>Admission Information</b>

<br><br>

Admissions are open now 🌈

<br>

You can fill the admission form from our Admission page.

<br><br>

Our team will contact you soon.

`;

}





else if(text.includes("fee") || text.includes("fees")){


reply = `


💰 <b>Fee Details</b>


<br><br>


Our fee structure depends on the class selected.


<br>


For complete fee details, please contact the KidVerse office 📞


`;

}






else if(text.includes("teacher")){


reply = `


👩‍🏫 <b>Our Teachers</b>


<br><br>


KidVerse has qualified and caring teachers.


<br>


They use creative teaching methods to make learning fun.


`;

}






else if(text.includes("activity") || text.includes("activities")){


reply = `


🎨 <b>Activities</b>


<br><br>


We provide:


<br>

🎨 Art & Craft


<br>

🎵 Music & Dance


<br>

⚽ Sports


<br>

📚 Reading Activities


<br>

🌱 Nature Learning


`;

}





else if(text.includes("contact")){


reply = `


📞 <b>Contact Us</b>


<br><br>


You can contact KidVerse school office for more details.


`;

}





else{


reply = `


😊 I can help you with:


<br><br>


🎒 Admission


<br>

💰 Fees


<br>

👩‍🏫 Teachers


<br>

🎨 Activities


<br>

📞 Contact


`;

}





// Typing effect


let typing = document.createElement("div");


typing.className="bot-message";


typing.innerHTML="🤖 KidVerse AI is typing...";


chatBody.appendChild(typing);




chatBody.scrollTop = chatBody.scrollHeight;





setTimeout(()=>{


typing.remove();




chatBody.innerHTML += `


<div class="bot-message">


${reply}


</div>


`;



chatBody.scrollTop = chatBody.scrollHeight;



},1000);




}






// Button Click



if(sendBtn){


sendBtn.addEventListener("click",sendMessage);


}






// Enter Key Support


if(userMessage){


userMessage.addEventListener("keypress",(e)=>{


if(e.key==="Enter"){


sendMessage();


}


});


}







// ================= QUICK BUTTONS =================



function quickAsk(question){



userMessage.value = question;


sendMessage();



}






// Make function available to HTML buttons


window.quickAsk = quickAsk;