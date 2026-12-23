const audio = document.getElementById("audio");
const volumeDisplay = document.getElementById("volume");

const BassCanvas = document.getElementById("BassCanvas");
const MidCanvas = document.getElementById("MidCanvas");
const TrebleCanvas = document.getElementById("TrebleCanvas");

const BassCtx = BassCanvas.getContext("2d");
const MidCtx = MidCanvas.getContext("2d");
const TrebleCtx = TrebleCanvas.getContext("2d");

let audioContext;
let analyzer;
let spectrumData = [];

const barCount = 32;

audio.addEventListener("play", async function () {
    if (!audioContext) {
        audioContext = new AudioContext();

        const source =
            audioContext.createMediaElementSource(audio);

        source.connect(audioContext.destination);

        analyzer = Meyda.createMeydaAnalyzer({
            audioContext: audioContext,
            source: source,
            bufferSize: 2048,

            featureExtractors: ["rms", "amplitudeSpectrum"],

            callback: function (features) {
                volumeDisplay.textContent = 
                "Volume: " + features.rms.toFixed(3);

                spectrumData = features.amplitudeSpectrum;
                console.log("Spectrum data:", features.amplitudeSpectrum);                
            }
        });
    }

    await audioContext.resume();
    analyzer.start();
    });

function drawFrequencyBars(ctx, data, start, end) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const frequencies = data.slice(start, end);
    const groupSize = Math.max(
        1,
        Math.floor(frequencies.length / barCount)
    );

    const barWidth = ctx.canvas.width / barCount;

    for (let i = 0; i < barCount; i++) {
        let total = 0;

        for (let j = 0; j < groupSize; j++) {
            total += frequencies[i * groupSize + j] || 0;
        }

        const average = total / groupSize;
        const height = Math.min(
            average * 400,
            ctx.canvas.height
        );

        ctx.fillStyle = "#26a69a";

        ctx.fillRect(
            i * barWidth,
            ctx.canvas.height - height,
            barWidth - 2,
            height
        );
    }
}

function animate() {
    if (spectrumData.length > 0) {
        const third = Math.floor(spectrumData.length / 3);

        drawFrequencyBars(BassCtx, spectrumData, 0, third);
        drawFrequencyBars(MidCtx, spectrumData, third, third * 2);
        drawFrequencyBars(TrebleCtx, spectrumData, third * 2, spectrumData.length);
    }

    requestAnimationFrame(animate);
}

animate();

let newAudioInp = document.getElementById("new-audio");

newAudioInp.addEventListener("change", () => {
    let file = newAudioInp.files[0];

    if (file) {
        audio.src = URL.createObjectURL(file);
        audio.load();
    }
});

const playButton = document.querySelector(".audio-controller i");

playButton.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playButton.classList.remove("fa-play");
        playButton.classList.add("fa-pause");
    } else {
        audio.pause();
        playButton.classList.remove("fa-pause");
        playButton.classList.add("fa-play");
    }
});
