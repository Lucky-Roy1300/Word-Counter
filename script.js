const textArea = document.getElementById("text");
const wordCountEl = document.getElementById("wordCount");
const charCountEl = document.getElementById("charCount");
const readTimeEl = document.getElementById("readTime");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const toast = document.getElementById("toast");

function updateCounts() {
  const text = textArea.value.trim();
  const words = text === "" ? 0 : text.split(/\s+/).length;
  const chars = text.length;
  const readingTime = Math.ceil(words / 200); 

  wordCountEl.textContent = words;
  charCountEl.textContent = chars;
  readTimeEl.textContent = readingTime + " min";
}

textArea.addEventListener("input", updateCounts);

clearBtn.addEventListener("click", () => {
  textArea.value = "";
  updateCounts();
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(textArea.value).then(() => {
    showToast("📋 Text copied!");
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

