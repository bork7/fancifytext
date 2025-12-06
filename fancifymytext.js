function makeBigger() {
    document.getElementById("textInput").style.fontSize = "24pt";
}

function fancify() {
    const textArea = document.getElementById("textInput");
    if (document.getElementById("fancyShmancy").checked) {
        alert("Here comes the fancy!");
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    }
}

function boringify() {
    const textArea = document.getElementById("textInput");
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
}

function moo() {
    const textArea = document.getElementById("textInput");
    let text = textArea.value;
    text = text.toUpperCase();
    const parts = text.split(".");
    text = parts.join("-Moo.");
    textArea.value = text;
}