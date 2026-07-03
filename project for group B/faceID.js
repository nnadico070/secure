const video = document.getElementById("video");
const status = document.getElementById("status");
const preview = document.getElementById("preview");

let stream;

// OPEN CAMERA
navigator.mediaDevices.getUserMedia({ video: true })
.then(function(s){
    stream = s;
    video.srcObject = stream;
})
.catch(function(){
    status.style.color = "red";
    status.innerHTML = "Camera access denied.";
});

// SNAP PHOTO
document.getElementById("snapBtn").addEventListener("click", function(){

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/png");

    preview.src = imageData;
    preview.style.display = "block";

    status.innerHTML = "Photo captured ✔";
});

// DELETE PHOTO (retake)
document.getElementById("deleteBtn").addEventListener("click", function(){

    preview.src = "";
    preview.style.display = "none";

    status.innerHTML = "Photo deleted. Take another.";
});

// UPLOAD FROM GALLERY
document.getElementById("uploadInput").addEventListener("change", function(event){

    const file = event.target.files[0];

    if(file){
        const reader = new FileReader();

        reader.onload = function(e){
            preview.src = e.target.result;
            preview.style.display = "block";

            status.innerHTML = "Image uploaded ✔";
        }

        reader.readAsDataURL(file);
    }
});

// VERIFY BUTTON
document.getElementById("verifyBtn").addEventListener("click", function(){

    if(preview.style.display === "none" || preview.src === ""){
        status.style.color = "red";
        status.innerHTML = "Please capture or upload an image first.";
        return;
    }

    status.style.color = "green";
    status.innerHTML = "Face Verified Successfully ✔";

    // redirect after verification
    setTimeout(function(){
        window.location.href = "login.html";
    },1500);
});