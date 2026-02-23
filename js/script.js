const textInput = document.getElementById('textInput');
const targetButton = document.getElementById('theButton');
const changeButton = document.getElementById('changeButtonText');


changeButton.addEventListener('click', function() {
    const newText = textInput.value;

    if (newText.trim() !== '') {
        targetButton.textContent = newText;
    } else {
        alert("PLS ENTER A PROPER TEXT");
    }
});

///////


const myImage = document.getElementById('theImage');
const changePicButton = document.getElementById('changePictureBtn');
const urlInput = document.getElementById('imageUrl');
const customUrlBtn = document.getElementById('customUrlBtn');

const imageUrls = [
    "https://i.pinimg.com/736x/51/dd/b0/51ddb02a1d696220e906825b35d37da4.jpg",
    "https://i.pinimg.com/1200x/c0/f0/93/c0f093378b52f7374d6b61d79dba3c9c.jpg",
    "https://i.pinimg.com/1200x/18/1d/7d/181d7d55ed5fc7623707d9273d1e5a00.jpg"
]

let currentIndex = 0;

changePicButton.addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % imageUrls.length;
    myImage.src = imageUrls[currentIndex];
    console.log("new pic:", myImage.src);
});

customUrlBtn.addEventListener('click', function() {
    const newUrl = urlInput.value.trim();
    if(newUrl.trim() !== '') {
        myImage.src = newUrl;
        alert("Changed successfully!");
    } else {
        alert("yo bro provide a valid url gng");
    }
});

//////////////////


const link = document.getElementById('myLink');
const img = document.getElementById('myImage');

link.href = "https://youtube.com";
img.alt = "this is a very cool decorative image :)";

/////////////////

const list = document.getElementById('myList');
const item1 = list.firstElementChild;

item1.textContent = "cake n candles";