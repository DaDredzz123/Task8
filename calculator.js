const display = document.querySelector('.textdisplay input');

function clearDisplay(){
    display.value = '';
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function addDecimal(){
    let parts = display.value.split(/[\+\-\*\/]/);
    let lastPart = parts[parts.length - 1];

    if (!lastPart.includes('.')){
        display.value += '.';
    }
}

function calculate(){
    try{
        let result = eval(display.value);
        display.value = result;
    } catch(error){
        display.value = 'Error';
    }
}