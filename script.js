const slider = document.getElementById("size");
const sizeLabel = document.getElementById("sizeLabel");
const area = document.getElementById("area");

if (slider && sizeLabel && area) {
    slider.addEventListener("input", function () {
        const radius = Number(slider.value) / 2;

        sizeLabel.textContent = slider.value;
        area.textContent = Math.round(Math.PI * radius * radius);
    });
}
const timeSlider = document.getElementById("slider");
const shadowElement = document.getElementById("shadow");
const sunCircle = document.getElementById("sunball");
const timeDisplay = document.getElementById("time");
const hemisphereButton = document.getElementById("hemisphere");
let isNorth = true;
function updateSunAndShadow() {
    if (!timeSlider || !shadowElement || !sunCircle || !timeDisplay) {
        return;
    }
    let currentTime = Number(timeSlider.value);
    let shadowAngle = (currentTime - 12) * 15;
    if (!isNorth) {
        shadowAngle = 180 - shadowAngle;
    }
    shadowElement.style.transform = "rotate(" + shadowAngle + "deg)";
    let radians = (shadowAngle * Math.PI) / 180;

    sunCircle.style.left = (130 - 120 * Math.sin(radians)) + "px";
    sunCircle.style.top = (130 + 120 * Math.cos(radians)) + "px";

    let hours = Math.floor(currentTime);
    let minutes = Math.round((currentTime % 1) * 60);
    timeDisplay.textContent =
        hours + ":" + String(minutes).padStart(2, "0");
}
if (timeSlider) {
    timeSlider.addEventListener("input", updateSunAndShadow);
}
if (hemisphereButton) {

    hemisphereButton.onclick = function () {

        isNorth = !isNorth;

        if (isNorth) {
            hemisphereButton.textContent = "North (switch to South)";
        } else {
            hemisphereButton.textContent = "South (switch to North)";
        }

        updateSunAndShadow();
    };
}
updateSunAndShadow();
