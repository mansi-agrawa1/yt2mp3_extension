chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "START_CONVERSION") {
        convertVideo(message.url);
        sendResponse({ status: "started" });
    }
    return true;
});

async function convertVideo(videoUrl) {
    try {

        chrome.downloads.download({
            url: `http://localhost:8000/yt-to-mp3?url=${encodeURIComponent(videoUrl)}`,
            filename: "youtube-audio.mp3"
        });

    } catch (err) {
        console.error("Conversion failed:", err);
    }
}
