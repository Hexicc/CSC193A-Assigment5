
function biggerButton(){
    alert("Hello, world!");
    document.getElementById("textArea").style.fontSize = "24pt";
}

function radioButton(){

    let textArea = document.getElementById("textArea");
    
    if (document.getElementById("fancy").checked){
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function mooButton(){
    let textArea = document.getElementById("textArea");

    var str = textArea.value = textArea.value.toUpperCase();;
    var parts = str.split(".");
    str = parts.join("-MOO.");
    textArea.value = str;

}