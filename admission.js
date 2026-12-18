if (typeof emailjs !== "undefined"){
    emailjs.init({
        publicKey:"GabFOHSGPHPFVOUJd"
    });
}
console.log("EmailJS loaded:", typeof emailjs);
console.log("Admission JavaScript is running!")
const admissionForm = document.getElementById("admissionForm");


let applications = JSON.parse(localStorage.getItem("applications")) ||[];

admissionForm.addEventListener("submit", function(event){
    event.preventDefault();

    const studentName = document.getElementById("studentName").value;
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const parentname = document.getElementById("parentname").value;
    const phone = document.getElementById("phone").value;

    const application = {
        studentName: studentName,
        dob: dob,
        gender: gender,
        parentName: parentname,
        phone: phone,
        status: "Pending"
    };

    applications.push(application);

    localStorage.setItem("applications", JSON.stringify(applications));

    emailjs.send("service_kmzd758", "template_2bvdepc", {
        studentName: studentName,
        dob: dob,
        gender: gender,
        parentname: parentname,
        phone: phone
    })
    .then(function(response) {
        alert("Application submitted successfully!");
        admissionForm.reset();
    })
    .catch(function(error){
        alert("Application saved, but email could not be sent.");
        console.log(error);
    });

});