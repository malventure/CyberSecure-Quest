/**
 * Reusable one-question-at-a-time quiz renderer.
 * Supports local quizzes and Laravel server-scored quizzes.
 */

export function mountQuiz({
  root,
  questions,
  onComplete,
  mode = "assessment",
  title = "Knowledge check",
  submitLabel = "Submit quiz"
}) {
  let index = 0;
  let answers = Array(questions.length).fill(null);
  let submitted = false;

  // Automatically detect Laravel questions when possible.
  const serverMode =
    mode === "server" ||
    (
      questions.length > 0 &&
      questions.every(question =>
        question.id &&
        Array.isArray(question.answer_options)
      )
    );

  function getOptions(question) {
    if (serverMode) {
      return question.answer_options.map(option => ({
        id: Number(option.id),
        text: option.option_text
      }));
    }

    return question.options.map((text, id) => ({
      id,
      text
    }));
  }

  function render() {
    if (!questions.length) {
      root.innerHTML = `
        <div class="panel p-4 text-center">
          <h2 class="h5">No questions available</h2>
          <p class="muted-copy">Please try again later.</p>
        </div>
      `;
      return;
    }

    const q = questions[index];
    const options = getOptions(q);
    const progress = ((index + 1) / questions.length) * 100;

    root.innerHTML = `
      <div class="panel quiz-panel">

        <div class="d-flex justify-content-between align-items-center mb-3">
          <span class="eyebrow">${title}</span>

          <span class="small muted-copy">
            Question ${index + 1} of ${questions.length}
          </span>
        </div>

        <div class="progress mb-4"
             role="progressbar"
             aria-valuenow="${Math.round(progress)}"
             aria-valuemin="0"
             aria-valuemax="100">

          <div class="progress-bar"
               style="width:${progress}%">
          </div>
        </div>

        <h2 class="h4 mb-4">${q.question}</h2>

        <div class="d-grid gap-2">

          ${options.map((option, i) => `
            <button
              type="button"
              class="answer-option ${
                answers[index] === option.id ? "selected" : ""
              }"
              data-answer="${option.id}"
              aria-pressed="${answers[index] === option.id}"
            >
              <span class="answer-letter">
                ${String.fromCharCode(65 + i)}
              </span>

              ${option.text}
            </button>
          `).join("")}

        </div>

        <div class="d-flex justify-content-between align-items-center mt-4 gap-2">

          <button
            class="btn btn-outline-light btn-sm"
            id="prevQuestion"
            ${index === 0 ? "disabled" : ""}
          >
            <i class="bi bi-arrow-left"></i> Back
          </button>

          <button
            class="btn btn-primary"
            id="nextQuestion"
            ${answers[index] === null ? "disabled" : ""}
          >
            ${
              index === questions.length - 1
                ? submitLabel
                : "Next question"
            }

            <i class="bi bi-arrow-right"></i>
          </button>

        </div>

      </div>
    `;

    root.querySelectorAll("[data-answer]").forEach(button => {
      button.addEventListener("click", () => {
        answers[index] = Number(button.dataset.answer);
        render();
      });
    });

    root.querySelector("#prevQuestion").addEventListener("click", () => {
      if (index > 0) {
        index--;
        render();
      }
    });

    root.querySelector("#nextQuestion").addEventListener("click", () => {
      if (answers[index] === null) return;

      if (index < questions.length - 1) {
        index++;
        render();
      } else {
        finish();
      }
    });
  }

  function finish() {
    if (submitted) return;

    submitted = true;

    if (serverMode) {
      const serverAnswers = answers.map((answer, i) => ({
        question_id: Number(questions[i].id),
        answer_option_id: Number(answer)
      }));

      onComplete({
        answers: serverAnswers
      });

      return;
    }

    const correct = answers.reduce(
      (count, answer, i) =>
        count + (answer === questions[i].correct ? 1 : 0),
      0
    );

    onComplete({
      correct,
      total: questions.length,

      percent: Math.round(
        (correct / questions.length) * 100
      ),

      answers: answers.map((answer, i) => ({
        question: questions[i].question,
        selected: answer,
        correct: questions[i].correct,
        isCorrect: answer === questions[i].correct
      }))
    });
  }

  render();

  return {
    reset() {
      index = 0;
      answers = Array(questions.length).fill(null);
      submitted = false;
      render();
    }
  };
}