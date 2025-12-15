const dot1Button = document.getElementById('dot-1');
const dot1Popup = document.getElementById('dot-1-popup');

if (dot1Button && dot1Popup) {
    dot1Button.addEventListener('click', () => {
        dot1Popup.classList.toggle('is-visible');
        
    if (dot1Popup.classList.contains('is-visible')) {
        dot1Button.style.backgroundColor = "#F50F24";
} else {
    dot1Button.style.backgroundColor = "#247FFF";
}
    });

}

const dot2Button = document.getElementById('dot-2');
const dot2Popup = document.getElementById('dot-2-popup');

if (dot2Button && dot2Popup) {
    dot2Button.addEventListener('click', () => {
        dot2Popup.classList.toggle('is-visible');

        if (dot2Popup.classList.contains('is-visible')) {
            dot2Button.style.backgroundColor = "#F50F24";
        } else {
            dot2Button.style.backgroundColor = "#247FFF";
        }

    });
}

const dot3Button = document.getElementById('dot-3');
const dot3Popup = document.getElementById('dot-3-popup');

const selectQuestions = document.getElementById('questions-select');
const answerCont = document.getElementById('answer-cont');
if (dot3Button && dot3Popup) {
    dot3Button.addEventListener('click', () => {
        dot3Popup.classList.toggle('is-visible');

        if (dot3Popup.classList.contains('is-visible')) {
            dot3Button.style.backgroundColor = "#F50F24";
        } else {
            dot3Button.style.backgroundColor = "#247FFF";
        }
    });

    answerCont.textContent = selectQuestions.value;
    selectQuestions.addEventListener('change', () => {
        answerCont.textContent = selectQuestions.value;
    })
}

const star1Button = document.getElementById('star-1-btn');
const star1Popup = document.getElementById('star-popup');

if (star1Button && star1Popup) {
    star1Button.addEventListener('click', () => {
        star1Popup.classList.toggle('is-visible');
        
    if (star1Popup.classList.contains('is-visible')) {
        star1Button.querySelector('svg path').style.fill = "#FB7916";
} else {
    star1Button.querySelector('svg path').style.fill = "#F8F8FF";
}
    });

}

const star2Button = document.getElementById('star-2-btn');
const star2Popup = document.getElementById('star-2-popup');

if (star2Button && star2Popup) {
    star2Button.addEventListener('click', () => {
        star2Popup.classList.toggle('is-visible');
        
    if (star2Popup.classList.contains('is-visible')) {
        star2Button.querySelector('svg path').style.fill = "#247FFF";
} else {
    star2Button.querySelector('svg path').style.fill = "#F8F8FF";
}
    });

}


const star3Button = document.getElementById('star-3-btn');
const star3Popup = document.getElementById('star-3-popup');

if (star3Button && star3Popup) {
    star3Button.addEventListener('click', () => {
        star3Popup.classList.toggle('is-visible');
        
    if (star3Popup.classList.contains('is-visible')) {
        star3Button.querySelector('svg path').style.fill = "#F2D51D";
} else {
    star3Button.querySelector('svg path').style.fill = "#F8F8FF";
}
    });

}


const star4Button = document.getElementById('star-4-btn');
const star4Popup = document.getElementById('star-4-popup');

if (star4Button && star4Popup) {
    star4Button.addEventListener('click', () => {
        star4Popup.classList.toggle('is-visible');
        
    if (star4Popup.classList.contains('is-visible')) {
        star4Button.querySelector('svg path').style.fill = "#11F136";
} else {
    star4Button.querySelector('svg path').style.fill = "#F8F8FF";
}
    });

}

const cameraVideoStream = document.getElementById('star-2-camera');
const canvas = document.getElementById('star-2-canvas');

// Use scoped names so we don't clobber p5's width/height globals
const videoWidth = 288;
let videoHeight = 0;
let streaming = false;

if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia({ video: true })) {
  navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
    cameraVideoStream.srcObject = stream;
    cameraVideoStream.play();
  });
}

cameraVideoStream.addEventListener(
  "canplay",
  () => {
    if (streaming) return;

    videoHeight = cameraVideoStream.videoHeight / (cameraVideoStream.videoWidth / videoWidth);
    if (isNaN(videoHeight)) {
      videoHeight = videoWidth * 0.75; // fallback to 4:3
    }

    canvas.setAttribute("width", videoWidth);
    canvas.setAttribute("height", videoHeight);
    cameraVideoStream.setAttribute("width", videoWidth);
    cameraVideoStream.setAttribute("height", videoHeight);
    streaming = true;
  },
  false
);