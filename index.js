const metroStation = [
    "Rithal",
    "Rohini west",
    "Netaji subhash Palace",
    "Shashtri Nagar",
    "Kasheme Gate",
    "New delhi",
    "Rajiv Chowk",
    "patel chowk",
    "cantral secratarist",
    "lok kalyan marg",
    "AIMS",
    "green park",
    "malviya nagar",
    "saket",
    "qutub minar",
    "chatrapur",
    "sultanpur",
    "ghitroni",
    "arjan garh",
    "guru dronacharya",
    "sikanderpur",
    "mg road",
    "iffco chowk"
];

const SourceSelect = document.getElementById("source");
const DestinationSelect = document.getElementById("destination");

metroStation.forEach((station) => {
    SourceSelect.innerHTML += `<option value="${station}">${station}</option>`;
    DestinationSelect.innerHTML += `<option value="${station}">${station}</option>`;
});

function resetForm() {

    SourceSelect.value = "";
    DestinationSelect.value = "";

    document.getElementById("output").innerHTML = "";

    DestinationSelect.innerHTML =
    `<option value="">Select Destination Station</option>`;

    metroStation.forEach((station) => {
        DestinationSelect.innerHTML += `
        <option value="${station}">
            ${station}
        </option>`;
    });

}
function findRoute() {
    let source = SourceSelect.value;
    let destination = DestinationSelect.value;

    if (source === "" || destination === "") {
        alert("Please select both stations");
        return;
    }

    if (source === destination) {
        alert("Please select different stations");
        return;
    }

    let sourceindex = metroStation.indexOf(source);
    let destinationindex = metroStation.indexOf(destination);

    let route = [];
    if (sourceindex < destinationindex) {
        for (let i = sourceindex; i <= destinationindex; i++) {
            route.push(metroStation[i]);
        }
    } else {
        for (let i = sourceindex; i >= destinationindex; i--) {
            route.push(metroStation[i]);
        }
    }

    const totalstation = route.length - 1;
    let fare;

    if (totalstation <= 5) {
        fare = 20;
    } else if (totalstation <= 10) {
        fare = 30;
    } else if (totalstation <= 15) {
        fare = 40;
    } else {
        fare = 50;
    }

    let cost = fare + "RS";
    let traveltime = totalstation * 2;

    displayResult(route, totalstation, cost, traveltime);
}

function displayResult(route, station, fare, traveltime) {
    let html = `
<div class="result-box">
<h1>Journey Information</h1>
<div class="info">
<b>Estimated fare:</b> ${fare}
</div>
<div class="info">
<b>Travel Time:</b> ${traveltime} Minutes
</div>
<div class="route">
<h3>Route Details</h3>
</div>
`;

    route.forEach((station, index) => {
        html += `
    <div class="stations">
    ${station}
    </div>
    `;
        if (index !== route.length - 1) {
            html += `
       <div class="arrow">⬇️</div>
        `;
        }
    });

    html += `
</div>`;
    document.getElementById("output").innerHTML = html;
}