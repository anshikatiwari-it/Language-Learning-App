// Function for Pronunciation (Text to Speech)
function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR'; // Change to 'es-ES' for Spanish, etc.
    window.speechSynthesis.speak(utterance);
}

// Example Data for the app
const vocabulary = [
    { word: "Bonjour", translation: "Hello" },
    { word: "Merci", translation: "Thank you" },
    { word: "L'eau", translation: "Water" }
];