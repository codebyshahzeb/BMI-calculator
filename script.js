const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const resultEl = document.getElementById("result");
const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", () => {
    const weight = parseFloat(weightInput.value);
    const heightCm = parseFloat(heightInput.value);

    if(isNaN(weight) || weight <=0 || isNaN(heightCm) || heightCm <=0){
        alert("Enter valid values");
        return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);

    resultEl.textContent = `Your BMI: ${bmi.toFixed(2)}`;
});

// I have already wrritten js code for this project 