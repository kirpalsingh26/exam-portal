const quizContainer =
    document.getElementById("quiz-container");
const questions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "Lyon", "Marseille", "Nice"],
        answer: "Paris"
    },
    {
        question: "What is the currency of Japan?",
        options: ["Euro", "Dollar", "Yen", "Pound"],
        answer: "Yen"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    }
];
questions.forEach((q, index) => {
    const box = document.createElement("div");
    box.className = "question-box";

    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${q.question}`;
    box.appendChild(title);

    q.options.forEach(option => {
        const label = document.createElement("label");
        label.className = "option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = `question-${index}`;
        radio.value = option;

        label.appendChild(radio);
        label.appendChild(
            document.createTextNode(" " + option)
        );

        box.appendChild(label);
    });

    quizContainer.appendChild(box);
});

function checkAnswers() {
    let score = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(
            `input[name="question-${index}"]:checked`
        );

        if (selected && selected.value === q.answer) {
            score++;
        }
    });

    document.getElementById("result").textContent =
        `Your score: ${score} / ${questions.length}`;
}