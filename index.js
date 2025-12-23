// PLAN:
// when click on button
// get input value
// multiple by each unit
// create 3 HTML
// show in container

/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const feet = 3.281
const gallon = 0.264
const pound = 2.204

const inputEl = document.querySelector("#input-el")
const btnEl = document.querySelector("#btn-el")

const containerFeetEL= document.querySelector("#meter-feet .conversion-value")
const containerGallonEl= document.querySelector("#liters-gallons .conversion-value")
const containerPoundEl = document.querySelector("#kilo-pounds .conversion-value")

inputEl.addEventListener("input", function(){
    const inputValue = inputEl.value
    if (inputValue) {
        btnEl.disabled = false
    } else {
        btnEl.disabled = true
    }
})

// TRIGGER FUNCTION FROM BUTTON
// get value and convert
// generate HTML text and show
btnEl.addEventListener("click", function(){
    if (inputEl.value === ""){
        btnEl.disabled = true;
    } else {
        let inputValue = inputEl.value
    
        const feetResultValue = convertUnit(inputValue, feet);
        const feetResultHTML = generateHTML(inputValue, feetResultValue.imperialResult, "feet", feetResultValue.metricResult, 'meter')
        containerFeetEL.innerHTML = feetResultHTML
        
        const gallonResultValue = convertUnit(inputValue, gallon)
        const gallonResultHTML = generateHTML(inputValue, gallonResultValue.metricResult, "liter", gallonResultValue.imperialResult, "gallon")
        containerGallonEl.innerHTML = gallonResultHTML
        
        const poundResultValue = convertUnit(inputValue, pound)
        const poundResultHTML = generateHTML(inputValue, poundResultValue.metricResult, "kilo", poundResultValue.imperialResult, "pound")
        containerPoundEl.innerHTML = poundResultHTML
    }
})

// CONVERTION
function convertUnit (inputValue, unit) {
    const imperialResult = Number(inputValue * unit).toFixed(3)
    const metricResult = Number(inputValue / unit).toFixed(3)
    return { imperialResult, metricResult }
}

// GENERATE HTML
function generateHTML(inputValue, imperialResul, unitImperial, metricResult, unitMetric) {
    return `
            ${inputValue} ${unitMetric} = ${imperialResul} ${unitImperial} | 
            ${inputValue} ${unitImperial} = ${metricResult} ${unitMetric}
    `
}