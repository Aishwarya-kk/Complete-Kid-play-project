/*=========================================
    KidVerse Admission System
    Developed by AISHWARYA K
    SEA College of Engineering
=========================================*/

const admissionForm = document.getElementById("admissionForm");

const popup = document.getElementById("successPopup");

let admissionNumber = localStorage.getItem("admissionNumber");

if(admissionNumber == null){

    admissionNumber = 1000;

}else{

    admissionNumber = parseInt(admissionNumber);

}

admissionForm.addEventListener("submit",function(e){

    e.preventDefault();

    const parentName =
    document.getElementById("parentName").value.trim();

    const childName =
    document.getElementById("childName").value.trim();

    const age =
    document.getElementById("age").value;

    const gender =
    document.getElementById("gender").value;

    const email =
    document.getElementById("email").value.trim();

    const phone =
    document.getElementById("phone").value.trim();

    const studentClass =
    document.getElementById("class").value;

    const address =
    document.getElementById("address").value.trim();

    if(
        parentName=="" ||
        childName=="" ||
        age=="" ||
        gender=="" ||
        email=="" ||
        phone=="" ||
        studentClass=="" ||
        address==""
    ){

        alert("Please fill all fields.");

        return;

    }

    if(age<2 || age>6){

        alert("Age should be between 2 and 6 years.");

        return;

    }

    if(phone.length!=10){

        alert("Enter a valid 10 digit phone number.");

        return;

    }

    admissionNumber++;

    localStorage.setItem(
        "admissionNumber",
        admissionNumber
    );

    const student={

        admissionId:"KV"+admissionNumber,

        parentName,

        childName,

        age,

        gender,

        email,

        phone,

        studentClass,

        address,

        date:new Date().toLocaleDateString()

    };

    let students=
    JSON.parse(localStorage.getItem("students")) || [];

    students.push(student);

    localStorage.setItem(

        "students",

        JSON.stringify(students)

    );

    popup.style.display="flex";

    createReceipt(student);

});
function closePopup(){

    popup.style.display="none";

    admissionForm.reset();

}

function createReceipt(student){

    const receipt=`

=====================================

       KidVerse Play School

=====================================

Admission ID : ${student.admissionId}

Parent Name : ${student.parentName}

Child Name : ${student.childName}

Age : ${student.age}

Gender : ${student.gender}

Class : ${student.studentClass}

Phone : ${student.phone}

Email : ${student.email}

Date : ${student.date}

=====================================

Thank You for Choosing KidVerse

=====================================

`;

    localStorage.setItem(

        "receipt",

        receipt

    );

}
/*=========================================
    PRINT RECEIPT
=========================================*/

function printReceipt(){

    const receipt =
    localStorage.getItem("receipt");

    if(!receipt){

        alert("No receipt found.");

        return;

    }

    const printWindow =
    window.open("","_blank");

    printWindow.document.write(

        "<pre style='font-size:18px;font-family:monospace;'>"

        + receipt +

        "</pre>"

    );

    printWindow.document.close();

    printWindow.print();

}

/*=========================================
    DOWNLOAD RECEIPT
=========================================*/

function downloadReceipt(){

    const receipt =
    localStorage.getItem("receipt");

    if(!receipt){

        alert("No receipt available.");

        return;

    }

    const blob =
    new Blob([receipt],{type:"text/plain"});

    const url =
    URL.createObjectURL(blob);

    const a =
    document.createElement("a");

    a.href=url;

    a.download="KidVerse_Admission_Receipt.txt";

    a.click();

    URL.revokeObjectURL(url);

}

/*=========================================
    TOTAL ADMISSIONS
=========================================*/

function totalAdmissions(){

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    return students.length;

}

console.log(

"Total Admissions : " +

totalAdmissions()

);

/*=========================================
    SEARCH STUDENT
=========================================*/

function searchAdmission(id){

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    const student =

    students.find(

    s=>s.admissionId===id

    );

    if(student){

        console.table(student);

    }

    else{

        alert("Admission ID Not Found");

    }

}

/*=========================================
    DELETE STUDENT
=========================================*/

function deleteAdmission(id){

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    students = students.filter(

        s=>s.admissionId!==id

    );

    localStorage.setItem(

        "students",

        JSON.stringify(students)

    );

}

/*=========================================
    SHOW ALL STUDENTS
=========================================*/

function showStudents(){

    const students =

    JSON.parse(

    localStorage.getItem("students")

    ) || [];

    console.table(students);

}
/*=========================================
    EXPORT DATA
=========================================*/

function exportStudents(){

    const students =

    JSON.parse(

    localStorage.getItem("students")

    ) || [];

    const data =

    JSON.stringify(

    students,

    null,

    2

    );

    const blob =

    new Blob(

    [data],

    {

        type:"application/json"

    });

    const url =

    URL.createObjectURL(blob);

    const a =

    document.createElement("a");

    a.href=url;

    a.download="KidVerseStudents.json";

    a.click();

    URL.revokeObjectURL(url);

}

/*=========================================
    WELCOME MESSAGE
=========================================*/

window.onload=()=>{

    console.log(

    "Welcome to KidVerse Admission Portal"

    );

};

/*=========================================
    END OF FILE
=========================================*/