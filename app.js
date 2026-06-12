const cameraSection = document.getElementById("cameraSection");
const camera = document.getElementById("camera");
const overlayImage = document.getElementById("overlayImage");

const opacitySlider = document.getElementById("opacitySlider");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const closeBtn = document.getElementById("closeBtn");
const lockBtn = document.getElementById("lockBtn");
const imageUpload = document.getElementById("imageUpload");

let stream = null;

let isDragging = false;
let isLocked = false;

let startX = 0;
let startY = 0;

let currentX = 0;
let currentY = 0;

/* --------------------------
Built-in SVG Drawings
-------------------------- */

const drawings = {

stickman:
"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><circle cx='100' cy='60' r='35' fill='none' stroke='white' stroke-width='4'/><line x1='100' y1='95' x2='100' y2='170' stroke='white' stroke-width='4'/><line x1='60' y1='120' x2='140' y2='120' stroke='white' stroke-width='4'/><line x1='100' y1='170' x2='70' y2='195' stroke='white' stroke-width='4'/><line x1='100' y1='170' x2='130' y2='195' stroke='white' stroke-width='4'/></svg>",

triangle:
"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><polygon points='100,20 180,180 20,180' fill='none' stroke='white' stroke-width='4'/></svg>",

square:
"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect x='30' y='30' width='140' height='140' fill='none' stroke='white' stroke-width='4'/></svg>"

};

/* --------------------------
Open Camera
-------------------------- */

async function startCamera() {

try {

    stream =
        await navigator.mediaDevices.getUserMedia({

            video: {
                facingMode: {
                    ideal: "environment"
                }
            },

            audio: false

        });

    camera.srcObject = stream;

} catch (error) {

    alert(
        "Camera access denied or unavailable."
    );

    console.error(error);

}

}

/* --------------------------
Load Drawing
-------------------------- */

async function loadDrawing(type) {

overlayImage.src = drawings[type];

cameraSection.classList.remove("hidden");

await startCamera();

}

/* --------------------------
Upload Image
-------------------------- */

imageUpload.addEventListener("change", (event) => {

const file = event.target.files[0];

if (!file) return;

const reader = new FileReader();

reader.onload = async function(e) {

    overlayImage.src = e.target.result;
    
    overlayImage.src = "";
currentX = 0;
currentY = 0;

    cameraSection.classList.remove("hidden");

    await startCamera();

};

reader.readAsDataURL(file);

});

/* --------------------------
Opacity Slider
-------------------------- */

opacitySlider.addEventListener("input", () => {

overlayImage.style.opacity =
    opacitySlider.value / 100;

});

/* --------------------------
Lock / Unlock Overlay
-------------------------- */

lockBtn.addEventListener("click", () => {

isLocked = !isLocked;

if (isLocked) {

    lockBtn.textContent = "🔒 Locked";

} else {

    lockBtn.textContent = "🔓 Unlock";

}

});

/* --------------------------
Fullscreen
-------------------------- */

fullscreenBtn.addEventListener("click", () => {

if (!document.fullscreenElement) {

    document.documentElement.requestFullscreen();

} else {

    document.exitFullscreen();

}

});

/* --------------------------
Close Camera
-------------------------- */

closeBtn.addEventListener("click", () => {

cameraSection.classList.add("hidden");

if (stream) {

    stream.getTracks().forEach(track => {

        track.stop();

    });

}

});

/* --------------------------
Mouse Drag
-------------------------- */

overlayImage.addEventListener("mousedown", (e) => {

if (isLocked) return;

isDragging = true;

startX = e.clientX - currentX;
startY = e.clientY - currentY;

});

document.addEventListener("mousemove", (e) => {

if (!isDragging || isLocked) return;

currentX = e.clientX - startX;
currentY = e.clientY - startY;

overlayImage.style.transform =
    `translate(-50%, -50%)
     translate(${currentX}px, ${currentY}px)`;

});

document.addEventListener("mouseup", () => {

isDragging = false;

});

/* --------------------------
Touch Drag
-------------------------- */

overlayImage.addEventListener("touchstart", (e) => {

if (isLocked) return;

isDragging = true;

startX =
    e.touches[0].clientX - currentX;

startY =
    e.touches[0].clientY - currentY;

});

document.addEventListener("touchmove", (e) => {

if (!isDragging || isLocked) return;

currentX =
    e.touches[0].clientX - startX;

currentY =
    e.touches[0].clientY - startY;

overlayImage.style.transform =
    `translate(-50%, -50%)
     translate(${currentX}px, ${currentY}px)`;

});

document.addEventListener("touchend", () => {

isDragging = false;

});

/* --------------------------
Prevent Browser Dragging
-------------------------- */

overlayImage.addEventListener("dragstart", (e) => {

e.preventDefault();

});