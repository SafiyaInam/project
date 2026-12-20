console.log("SCRIPT IS RUNNING");

const audio = document.getElementById("audio");
const volumeDisplay = document.getElementById("volume");

const canvas = document.getElementById("visualizer");
const ctx = canvas.getContext("2d");

let audioContext;
let analyzer;
let analyzerStarted = false;

let spectrumData = [];
let peak = 0;

const barCount = 64;
let barHeights = new Array(barCount).fill(0);

// Set up audio analysis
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

            featureExtractors: [
                "rms",
                "amplitudeSpectrum"
            ],

            callback: function(features) {

                // Display overall volume
                volumeDisplay.textContent =
                    "Volume: " + features.rms.toFixed(3);

                // Store frequency information
                spectrumData = features.amplitudeSpectrum;
             console.log("Frequency data:", spectrumData);
            }
        });
    }

    await audioContext.resume();

    if (!analyzerStarted) {
        analyzer.start();
        analyzerStarted = true;
    }

});

// Draw the frequency visualisation
function drawVisualiser() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Find the average strength of each group of frequencies
    const groupSize = Math.floor(
        spectrumData.length / barCount
    );

    let values = [];

    for (let i = 0; i < barCount; i++) {

        let total = 0;

        for (let j = 0; j < groupSize; j++) {

            total += spectrumData[i * groupSize + j] || 0;

        }

        values.push(total / groupSize);
    }

    // Find the strongest frequency group
    const maxValue = Math.max(...values, 0.000001);

    peak = Math.max(maxValue, peak * 0.98);

    // Draw the bars
    const barWidth = canvas.width / barCount;

    for (let i = 0; i < barCount; i++) {

        const targetHeight =
            (values[i] / peak) * canvas.height * 0.9;

        // Smooth the movement
        barHeights[i] +=
            (targetHeight - barHeights[i]) * 0.25;

        const height = barHeights[i];

        const x = i * barWidth;
        const y = canvas.height - height;

        // Create a colour gradient
        const gradient = ctx.createLinearGradient(
            0, canvas.height, 0, 0
        );

        gradient.addColorStop(0, "#26a69a");
        gradient.addColorStop(1, "#62d9e8");

        ctx.fillStyle = gradient;

        ctx.fillRect(
            x + 2,
            y,
            barWidth - 4,
            height
        );
    }

    requestAnimationFrame(drawVisualiser);
}

// Start the animation
drawVisualiser();
ctx.clearRect(0, 0, canvas.width, canvas.height);
f (spectrumData.length === 0) {
    requestAnimationFrame(drawVisualiser);
    return;
}


function setup() {
    createCanvas (256, 256); 
    colorMode(HSB);
    angleMode (DEGREES) ;
    button = createButton('toggle');
    button.mousePressed(toggleSong) ;
    song.play();
    fft = new p5. FFT(0, 64);
    w = width / 64;
}

function draw() {
    background (0);
    var spectrum = fft.analyze();
    console. log (spectrum);
    //stroke (255);
    noStroke();
    for (var i = 0; i < spectrum. length; i++) {
        var amp = spectrum[il;
        var y = map(amp, 0, 256, height, 0);
        fill(i, 255, 255); 
        rect(i * w, y, w - 2, height - y);
    }

    stroke(255);
    noFill();
        

    
