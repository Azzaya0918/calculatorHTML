const display = document.getElementById("display");

let historyList = [];

function appendValue(value){

    // Хоосон үед олон 0 дарахаас сэргийлэх
    if(display.value === "" && value === "0"){
        display.value = "0";
        return;
    }

    // Зөвхөн 0 байхад дахин 0 нэмэхгүй
    if(display.value === "0" && value === "0"){
        return;
    }

    // Нэг тоон дотор олон цэг оруулахгүй
    if(value === "."){

        let parts = display.value.split(/[+\-*/]/);
        let currentNumber = parts[parts.length - 1];

        if(currentNumber.includes(".")){
            return;
        }
    }

    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function backspace(){
    display.value = display.value.slice(0,-1);
}

function squareRoot(){
    if(display.value !== ""){
        display.value = Math.sqrt(parseFloat(display.value));
    }
}

function calculate(){

    try{

        let expression = display.value;
        let result = eval(expression);

        historyList.push(
            expression + " = " + result
        );

        display.value = result;

    }catch{

        display.value = "Error";

    }
}

function showHistory(){

    const popup =
        document.getElementById("historyPopup");

    const content =
        document.getElementById("historyContent");

    content.innerHTML = "";

    if(historyList.length === 0){

        content.innerHTML =
            "<p>History хоосон байна</p>";

    }else{

        historyList.forEach(item => {

            content.innerHTML +=
                `<div class="history-item">${item}</div>`;

        });

    }

    popup.style.display = "block";

    function closeHistory(){

    document.getElementById(
        "historyPopup"
    ).style.display = "none";
}
}