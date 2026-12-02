function validateform(){
    event.preventDefault();
    let x=document.forms["myForm"]["fname"].value;
    let y=document.forms["myForm"]["email"].value;
    let z=document.forms["myForm"]["message"].value;

    if(x===""){
        alert("Name must be filled out");
        return;
    }

    let emailvalidity=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailvalidity.test(email)){
        alert("Email is invalid");
    }

    if(z===""){
        alert("Message must be filled out");
        return;
    }



    console.log(x);
    console.log(y);
    console.log(z);
}