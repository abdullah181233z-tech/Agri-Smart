var btn = document.getElementById("diagnoseBtn");
var targetPage = "shakhes.html";

function goToDiagnosePage() {
  window.location.href = targetPage;
}

const fileInput = document.getElementById("plantImageInput");
const uploadIconBtn = document.getElementById("uploadIconBtn");
const placeholderContent = document.getElementById("placeholderContent");
const previewImg = document.getElementById("previewImg");
const analyzeBtn = document.getElementById("analyzeBtn");
const changeBtn = document.getElementById("changeBtn");

function openImagePicker() {
  fileInput.click();
}

uploadIconBtn.addEventListener("click", openImagePicker);
changeBtn.addEventListener("click", openImagePicker);

function handleImageChange() {
  const file = fileInput.files[0];
  if (!file) return;

  const imageUrl = URL.createObjectURL(file);
  previewImg.src = imageUrl;
  previewImg.style.display = "block";

  placeholderContent.style.display = "none";

  analyzeBtn.classList.add("image-added");
  changeBtn.style.display = "inline-block";
}

fileInput.addEventListener("change", handleImageChange);
