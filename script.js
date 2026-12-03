const audio = document.getElementById("audio");
const volumeDisplay = document.getElementById("volume");

let audioContext;
let analyzer;

audio.addEventListener("play", async function () {

    console.log("Audio play detected!");

    if (!audioContext) {

        audioContext = new AudioContext();

        const source = audioContext.createMediaElementSource(audio);

        // Connect audio to your speakers
        source.connect(audioContext.destination);

        // Create Meyda analyser
        analyzer = Meyda.createMeydaAnalyzer({
            audioContext: audioContext,
            source: source,
            bufferSize: 512,
            featureExtractors: ["rms"],

            callback: (features) => {
                console.log("Volume:", features.rms);

                volumeDisplay.textContent =
                    "Volume: " + features.rms.toFixed(3);
            }
        });
    }

    await audioContext.resume();

    analyzer.start();

});
