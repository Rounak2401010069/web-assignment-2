function scrollContact(){
document.getElementById("contact")
.scrollIntoView({behavior:"smooth"});
}
function submitForm(){
document.getElementById("msg")
.innerText="Message sent successfully!";
return false;
}
