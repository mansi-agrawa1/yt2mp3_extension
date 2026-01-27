const convertBtn = document.getElementById("convertBtn");
const ytUrlInput = document.getElementById("ytUrl");
const loadingDiv = document.getElementById("loading");
const resultDiv = document.getElementById("result");
const downloadLink = document.getElementById("downloadLink");

// CHANGE THIS to your backend URL
const API_BASE = "http://localhost:8000/yt-to-mp3";

convertBtn.addEventListener("click", async () => {
  const ytUrl = ytUrlInput.value.trim();
  if (!ytUrl) return;

  loadingDiv.style.display = "block";
  resultDiv.style.display = "none";
  convertBtn.disabled = true;

  try {
    const response = await fetch(
      `${API_BASE}?url=${encodeURIComponent(ytUrl)}`
    );

    if (!response.ok) {
      throw new Error("Conversion failed");
    }

    // Get MP3 as blob
    const blob = await response.blob();
    const downloadUrl = URL.createObjectURL(blob);

    // Try to extract filename from headers
    const contentDisposition = response.headers.get("Content-Disposition");
    let filename = "audio.mp3";

    if (contentDisposition) {
      const match = contentDisposition.match(/filename="(.+)"/);
      if (match) filename = match[1];
    }

    downloadLink.href = downloadUrl;
    downloadLink.download = filename;

    loadingDiv.style.display = "none";
    resultDiv.style.display = "block";
  } catch (err) {
    alert("Something went wrong");
    loadingDiv.style.display = "none";
  } finally {
    convertBtn.disabled = false;
  }
});
