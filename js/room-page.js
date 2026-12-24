
/**
 * Dynamic lesson and room quiz controller.
 * Laravel API:
 * GET /api/rooms/{id}
 * POST /api/rooms/{id}/attempts
 */

import { mountQuiz } from "./quiz-engine.js";
import { api } from "./api.js";
import { requireAuth, renderNav, toast } from "./app.js";

if (requireAuth()) {
    renderNav();

    const id = Number(new URLSearchParams(location.search).get("id"));
    const root = document.querySelector("#roomRoot");

    if (!root || !Number.isInteger(id) || id < 1) {
        if (root) {
            root.innerHTML = `
                <div class="panel p-4">
                    Invalid room.
                    <a href="dashboard.html">Return to hub</a>
                </div>`;
        }
    } else {
        loadRoom();
    }

    let room = null;

    async function loadRoom() {
        root.innerHTML = `
            <div class="panel p-4 text-center">
                <span class="spinner-border accent"></span>
                <p class="muted-copy mt-3">Loading room...</p>
            </div>`;

        try {
            const response = await api.getRoom(id);
            room = response.room;

            if (!room) {
                throw new Error("Room not found.");
            }

            showLesson();
        } catch (error) {
            root.innerHTML = `
                <div class="panel p-4 text-center">
                    <h2 class="h4">Unable to load room</h2>
                    <p class="muted-copy">${error.message}</p>
                    <a class="btn btn-primary" href="dashboard.html">
                        Return to hub
                    </a>
                </div>`;
        }
    }

    function showLesson() {
        root.innerHTML = `
            <a class="back-link" href="dashboard.html">
                <i class="bi bi-arrow-left"></i> Back to room hub
            </a>

            <div class="d-flex justify-content-between align-items-center mt-4 mb-2">
                <span class="eyebrow">
                    ROOM 0${id} / ${room.difficulty.toUpperCase()}
                </span>
                <span class="difficulty difficulty-${room.difficulty.toLowerCase()}">
                    ${room.difficulty}
                </span>
            </div>

            <h1 class="section-title">${room.title}</h1>
            <p class="lead muted-copy">${room.intro}</p>

            <div class="row g-3 mt-3">
                ${(room.lessons || []).map((lesson, i) => `
                    <div class="col-md-6">
                        <article class="lesson-card h-100">
                            <div class="lesson-index">0${i + 1}</div>
                            <h2 class="h5 mt-3">${lesson.title}</h2>
                            <p class="muted-copy mb-0">${lesson.body}</p>
                        </article>
                    </div>
                `).join("")}
            </div>

            <div class="panel p-4 mt-5 d-flex flex-column flex-md-row
                        justify-content-between align-items-md-center gap-3">
                <div>
                    <p class="eyebrow mb-1">READY FOR THE CHECKPOINT?</p>
                    <h2 class="h5 mb-1">
                        ${(room.questions || []).length}-question knowledge quiz
                    </h2>
                    <p class="muted-copy mb-0">
                        Score at least 70% to pass and unlock the next room.
                    </p>
                </div>

                <button class="btn btn-primary" id="startQuiz">
                    Start Quiz
                    <i class="bi bi-arrow-right ms-1"></i>
                </button>
            </div>
        `;

        root.querySelector("#startQuiz").addEventListener("click", showQuiz);
    }

    function showQuiz() {
        if (!room.questions || room.questions.length === 0) {
            toast("No quiz questions available for this room.");
            return;
        }

        root.innerHTML = `
            <a class="back-link" href="dashboard.html">
                <i class="bi bi-arrow-left"></i> Back to room hub
            </a>

            <div class="mt-4">
                <p class="eyebrow">ROOM 0${id} CHECKPOINT</p>
                <h1 class="section-title">${room.title}</h1>
            </div>

            <div id="roomQuiz"></div>
        `;

        mountQuiz({
            root: root.querySelector("#roomQuiz"),
            questions: room.questions,
            mode: "server",
            title: "ROOM KNOWLEDGE CHECK",
            submitLabel: "Submit answers",

            onComplete: async result => {
                const quizRoot = root.querySelector("#roomQuiz");

                quizRoot.innerHTML = `
                    <div class="panel p-4 text-center">
                        <span class="spinner-border accent"></span>
                        <p class="muted-copy mt-3">
                            Scoring your answers...
                        </p>
                    </div>
                `;

                try {
                    const response = await api.submitQuiz({
                        type: "room",
                        roomId: id,
                        answers: result.answers
                    });

                    const passed = response.passed;

                    quizRoot.innerHTML = `
                        <div class="panel result-panel text-center">
                            <div class="result-icon">
                                ${passed
                                    ? '<i class="bi bi-trophy-fill"></i>'
                                    : '<i class="bi bi-arrow-repeat"></i>'}
                            </div>

                            <p class="eyebrow mt-3">
                                ${passed ? "ROOM CLEARED" : "KEEP TRAINING"}
                            </p>

                            <h2 class="display-4 fw-bold">
                                ${response.correct}
                                <small class="fs-5 muted-copy">
                                    / ${response.total_questions}
                                </small>
                            </h2>

                            <h3 class="h4">
                                ${response.percent}%
                                ${passed ? "— Passed" : "— Not passed"}
                            </h3>

                            <p class="muted-copy">
                                ${passed
                                    ? "Great work. This room is now complete."
                                    : "You need 70% to pass. Review the lesson and try again."}
                            </p>

                            <div class="score-gain my-4">
                                <span class="accent fw-bold">
                                    +${response.scoreIncrease}
                                </span>
                                Online Safety Score
                                <span class="muted-copy">
                                    · Total ${response.newScore}/100
                                </span>
                            </div>

                            <div class="d-flex flex-column flex-sm-row
                                        justify-content-center gap-2">

                                ${passed
                                    ? `<a class="btn btn-primary"
                                          href="dashboard.html">
                                          Continue to hub
                                          <i class="bi bi-arrow-right ms-1"></i>
                                       </a>`
                                    : `<button class="btn btn-primary" id="retryQuiz">
                                          Retry quiz
                                       </button>
                                       <a class="btn btn-outline-light"
                                          href="dashboard.html">
                                          Back to hub
                                       </a>`
                                }
                            </div>
                        </div>
                    `;

                    if (passed) {
                        toast("Room cleared! Your progress has been saved.");

                        if (id === 4) {
                            quizRoot.querySelector(".result-panel")
                                ?.classList.add("celebrate");
                        }
                    } else {
                        quizRoot.querySelector("#retryQuiz")
                            ?.addEventListener("click", showQuiz);
                    }

                } catch (error) {
                    quizRoot.innerHTML = `
                        <div class="panel p-4 text-center">
                            <h2 class="h4">Could not submit quiz</h2>
                            <p class="muted-copy">${error.message}</p>
                            <button class="btn btn-primary" id="retrySubmit">
                                Try again
                            </button>
                        </div>
                    `;

                    quizRoot.querySelector("#retrySubmit")
                        ?.addEventListener("click", showQuiz);
                }
            }
        });
    }
}
