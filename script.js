const audio = document.getElementById("audio");
const volumeDisplay = document.getElementById("volume");

let audioContext;
let source;
let analyzer;

audio.addEventListener("play", async function () {

    // Only create the audio system once
    if (!audioContext) {

        audioContext = new AudioContext();

        // Connect the MP3 to the audio system
        source = audioContext.createMediaElementSource(audio);

        // Keep the music audible
        source.connect(audioContext.destination);

        // Set up Meyda
        analyzer = Meyda.createMeydaAnalyzer({
            audioContext: audioContext,
            source: source,
            bufferSize: 512,
            featureExtractors: ["rms"],

            callback: function(features) {
                const volume = features.rms;

                volumeDisplay.textContent =
                    "Volume: " + volume.toFixed(3);
            }
        });

        analyzer.start();
    }

    await audioContext.resume();

});
