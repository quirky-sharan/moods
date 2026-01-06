const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Speech Recognition not supported. Use Chrome.");
}

const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = false;
recognition.lang = "en-US";

let listening = false;

// MUST be user gesture
document.body.addEventListener("click", () => {
  if (!listening) {
    recognition.start();
    listening = true;
    console.log("🎤 Voice recognition started");
  }
});

recognition.onresult = (event) => {
  const last = event.results[event.results.length - 1][0].transcript
    .toLowerCase()
    .trim();

  console.log("Heard:", last);

  if (last.includes("i want to feel calm")) {
    console.log("Already on calm page");
  }

  if (last.includes("i want to feel sad")) {
    window.location.href = "sad.html";
  }

  if (last.includes("i want to feel happy")) {
    window.location.href = "happy.html";
  }
};

recognition.onerror = (e) => {
  console.error("Speech error:", e.error);
};

recognition.onend = () => {
  if (listening) {
    recognition.start(); // SAFE restart
  }
};
