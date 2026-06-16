
const lessons = [
    {
        word: "Apple",
        translation: "सेब"
    },
    {
        word: "Water",
        translation: "पानी"
    },
    {
        word: "Book",
        translation: "किताब"
    },
    {
        word: "School",
        translation: "विद्यालय"
    },
    {
        word: "Friend",
        translation: "मित्र"
    }
];

const lessonContainer = document.getElementById("lessonContainer");

function loadLessons() {

    lessonContainer.innerHTML = "";

    lessons.forEach(item => {

        lessonContainer.innerHTML += `
            <div class="lesson-card">
                <h2>${item.word}</h2>
                <p>${item.translation}</p>
                <button onclick="speakWord('${item.word}')">
                    🔊 Pronounce
                </button>
            </div>
        `;
    });
}

function speakWord(word) {

    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "en-US";

    window.speechSynthesis.speak(speech);
}

loadLessons();