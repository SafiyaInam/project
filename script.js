
const audio = document.getElementById("audio");
const volumeDisplay = document.getElementById("volume");

let audioContext;
let analyzer;

audio.addEventListener("play", async function () {

    console.log("Audio play detected!");

    if (!audioContext) {

        audioContext = new AudioContext();

        const source = audioContext.createMediaElementSource(audio);

        source.connect(audioContext.destination);

        analyzer = Meyda.createMeydaAnalyzer({
            audioContext: audioContext,
            source: source,
            bufferSize: 512,
            featureExtractors: ["rms"],

            callback: function(features) {

                const volume = features.rms;

                volumeDisplay.textContent =
                    "Volume: " + volume.toFixed(3);

                console.log("Volume:", volume);
            }
        });
    }

    await audioContext.resume();
    analyzer.start();

});
