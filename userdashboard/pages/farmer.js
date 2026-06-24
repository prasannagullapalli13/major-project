const farmerData = {
    "Kharif": { crops: "వరి, జొన్నలు", fertilizer: "యూరియా, NPK" },
    "Rabi": { crops: "గోధుమలు, శనగలు", fertilizer: "డి.ఎ.పి (DAP)" }
};

function showAdvice() {
    const season = document.getElementById("seasonSelect").value;
    const data = farmerData[season];
    document.getElementById("adviceResult").innerHTML = `
        <p><strong>పంటలు:</strong> ${data.crops}</p>
        <p><strong>ఎరువులు:</strong> ${data.fertilizer}</p>
    `;
}