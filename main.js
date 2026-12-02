function validateform(){
    event.preventDefault();
    let x=document.forms["myForm"]["fname"]["email"]["contactmethod"]["message"].value;

    if(x==[""]){
        alert("Must be filled out");
        return;
    }

    console.log(x);
}