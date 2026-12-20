console.log("SCRIPT IS RUNNING");

const audio = document.getElementById("audio");
const volumeDisplay = document.getElementById("volume");

const bassCanvas = document.getElementById("bassCanvas");
const midCanvas = document.getElementById("midCanvas");
const trebleCanvas = document.getElementById("trebleCanvas");

const bassCtx = bassCanvas.getContext("2d");
const midCtx = midCanvas.getContext("2d");
const trebleCtx = trebleCanvas.getContext("2d");

const sampleRate = audioContext.sampleRate;
const frequencyResolution = sampleRate / 2048;

const bassEnd = Math.floor(250 / frequencyResolution);
const midEnd = Math.floor(4000 / frequencyResolution);

const third = Math.floor(spectrumData.length / 3);

drawFrequencyBars(bassCtx, spectrumData, 0, third);
drawFrequencyBars(midCtx, spectrumData, third, third * 2);
drawFrequencyBars(trebleCtx, spectrumData, third * 2, spectrumData.length);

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

        drawFrequencyBars(bassCtx, spectrumData, 0, third);
        drawFrequencyBars(midCtx, spectrumData, third, third * 2);
        drawFrequencyBars(trebleCtx, spectrumData, third * 2, spectrumData.length);
    }

    requestAnimationFrame(animate);
}

animate();
