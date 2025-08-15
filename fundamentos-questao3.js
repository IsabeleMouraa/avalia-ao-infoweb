function celsiusParaFahrenheit(c) {
    return (c * 9/5) + 32;
}

function fahrenheitParaCelsius(f) {
    return (f - 32) * 5/9;
}

console.log("30°C =", celsiusParaFahrenheit(30), "°F");
console.log("86°F =", fahrenheitParaCelsius(86), "°C");
