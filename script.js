let speech = new SpeechSynthesisUtterance();



let voices = [];
let voiceList = document.querySelector("select");

window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
  speech.voice = voices[0];
  voices.forEach((voice, i) => {
    voiceList.options[i] = new Option(voice.name, i);
  });
};

voiceList.addEventListener("change", () => {
  speech.voice = voices[voiceList.value];
});

document.querySelector("button").addEventListener("click", () => {
  speech.text = document.querySelector("textarea").value;
  window.speechSynthesis.speak(speech);
})