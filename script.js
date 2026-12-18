alert("Welcome to Kings Valley School!");
let button=document.getElementById("explorebtn");

button.addEventListener("click",function() {
    document.getElementById("about").scrollIntoView({
        behavior:"smooth"
    });
    
});


let applybutton = document.getElementById("applybtn");
let admissionForm = document.getElementById("admissionForm");
applybutton.addEventListener("click", function() {
    admissionForm.style.display="block";
});

admissionForm.addEventListener("submit", function(event){
    event.preventDefault();
let parentName = document.getElementById("parentName").value;

let phone = document.getElementById("phone").value;

let Class = document.getElementById("Class").value;

    admissionForm.style.display = "none";
    
    document.getElementById("message").textContent = "Thank you, " + parentName + "! Your application has been received.";
})

