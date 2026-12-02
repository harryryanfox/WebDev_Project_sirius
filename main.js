function validateform(){
    event.preventDefault();
    let x=document.getElementById["fname"].value;
    let y=document.getElementById["email"].value;
    let z=document.getElementById["message"].value;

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