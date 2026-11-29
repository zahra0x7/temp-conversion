const textBox = document.getElementById("textBox");
const celsiusToFahrenheit = document.getElementById("celsiusToFahrenheit");
const fahrenheitToCelsius = document.getElementById("fahrenheitToCelsius");
const result = document.getElementById("result");
let temp;

function convert() {
    if(celsiusToFahrenheit.checked){
        temp = Number(textBox.value);
        temp = temp * 9 / 5 + 32;
        result.textContent = temp.toFixed(1) + "℉";
    } else if(fahrenheitToCelsius.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * 9 / 5;
        result.textContent = temp.toFixed(1) + "℃";
    } else{
        result.textContent = "Select a Unit";
    }
}
