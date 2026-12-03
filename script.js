// Check whether Meyda has loaded
if (typeof Meyda !== "undefined") {
    console.log("Meyda is working!");
} else {
    console.log("Meyda has not loaded.");
}
const audio = document.getElementById("audio");

audio.addEventListener("play", async () => {

    const audioContext = new AudioContext();

    await audioContext.resume();

    const source = audioContext.createMediaElementSource(audio);

    const analyser = Meyda.createMeydaAnalyzer({
        audioContext: audioContext,
        source: source,
        bufferSize: 512,
        featureExtractors: ["rms"],
        callback: function(features) {

            const volume = features.rms;

            document.getElementById("volume").textContent =
                "Volume: " + volume.toFixed(3);
        }
    });

    analyser.start();
});
