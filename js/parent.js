/*=========================================
    KidVerse Parent Portal
    Developed by AISHWARYA K
    SEA College of Engineering
=========================================*/

const parentLogin =
document.getElementById("parentLogin");

const studentData = {

    parentId : "PARENT001",

    password : "kidverse123",

    studentName : "Aarav Sharma",

    studentClass : "LKG",

    attendance : "96%",

    achievement : "5 Awards"

};

parentLogin.addEventListener("submit", function(e){

    e.preventDefault();

    const parentId =
    document.getElementById("parentId").value.trim();

    const password =
    document.getElementById("parentPassword").value.trim();

    if(
        parentId === studentData.parentId &&
        password === studentData.password
    ){

        document.getElementById("studentName").innerHTML =
        studentData.studentName;

        document.getElementById("studentClass").innerHTML =
        studentData.studentClass;

        document.getElementById("attendance").innerHTML =
        studentData.attendance;

        document.getElementById("achievement").innerHTML =
        studentData.achievement;

        alert("Welcome to KidVerse Parent Portal");

    }

    else{

        alert("Invalid Parent ID or Password");

    }

});
/*=========================================
        DOWNLOAD REPORT CARD
=========================================*/

function downloadReport(){

    const report = `

==============================

      KidVerse Play School

==============================

Student Name : Aarav Sharma

Class : LKG

Attendance : 96%

English : A+

Mathematics : A

Drawing : A+

Music : A

Sports : A+

Teacher Remark :

Excellent performance.
Keep up the great work!

==============================

`;

    const blob =
    new Blob([report],{

        type:"text/plain"

    });

    const url =
    URL.createObjectURL(blob);

    const a =
    document.createElement("a");

    a.href = url;

    a.download = "Student_Report_Card.txt";

    a.click();

    URL.revokeObjectURL(url);

}
/*=========================================
      ATTENDANCE HISTORY
=========================================*/

const attendanceHistory = [

    { month: "January", attendance: "95%" },

    { month: "February", attendance: "97%" },

    { month: "March", attendance: "96%" },

    { month: "April", attendance: "98%" }

];

function showAttendanceHistory() {

    console.table(attendanceHistory);

}

/*=========================================
      SCHOOL NOTICES
=========================================*/

const notices = [

    "🎉 Annual Day on 25th December",

    "🚌 Educational Trip next Friday",

    "📚 Parent Teacher Meeting this Saturday",

    "🎨 Drawing Competition on Monday"

];

function showNotices() {

    notices.forEach((notice) => {

        console.log(notice);

    });

}

/*=========================================
      HOMEWORK STATUS
=========================================*/

const homework = [

    {

        subject: "English",

        status: "Completed"

    },

    {

        subject: "Math",

        status: "Completed"

    },

    {

        subject: "Drawing",

        status: "Pending"

    },

    {

        subject: "Music",

        status: "Completed"

    }

];

function showHomework() {

    console.table(homework);

}
/*=========================================
      FEE DETAILS
=========================================*/

const feeDetails = {

    total: 35000,

    paid: 25000,

    pending: 10000

};

function showFeeDetails() {

    console.table(feeDetails);

}

/*=========================================
      SAVE PARENT PREFERENCE
=========================================*/

function saveTheme(theme) {

    localStorage.setItem("parentTheme", theme);

}

function loadTheme() {

    return localStorage.getItem("parentTheme") || "Default";

}

/*=========================================
      PAGE LOAD
=========================================*/

window.addEventListener("load", () => {

    console.log("KidVerse Parent Portal Loaded");

    console.log("Theme :", loadTheme());

});

/*=========================================
      END OF FILE
=========================================*/
document.querySelectorAll(".faq-btn").forEach(btn=>{

btn.onclick=function(){

this.classList.toggle("active");

const content=this.nextElementSibling;

if(content.style.maxHeight){

content.style.maxHeight=null;

}else{

content.style.maxHeight=content.scrollHeight+"px";

}

}

});