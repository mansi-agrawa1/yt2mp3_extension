const convertBtn = document.getElementById("convertBtn");
// const ytUrlInput = document.getElementById("ytUrl");
const resultDiv = document.getElementById("result");
const downloadLink = document.getElementById("download");
const statusText = document.getElementById("status");


// CHANGE THIS to your backend URL
const API_BASE = "http://localhost:8000/yt-to-mp3";

convertBtn.addEventListener("click", async () => {
    // statusText.textContent = "Fetching video URL...";

    statusText.textContent = "Converting to MP3...";


    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const currentUrl = tab.url;

    if (!currentUrl.includes("youtube.com") && !currentUrl.includes("youtu.be")) {
        statusText.textContent = "This is not a YouTube page.";
        return;
    }

    statusText.textContent = "Converting to MP3...";

    chrome.runtime.sendMessage({
        type: "START_CONVERSION",
        url: currentUrl
    });
});


