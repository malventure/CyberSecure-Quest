
/**
 * Initial online safety assessment.
 * Questions and scoring are handled by Laravel.
 */

import { mountQuiz } from "./quiz-engine.js";
import { api } from "./api.js";
import { requireAuth, renderNav } from "./app.js";

if (requireAuth()) {
    renderNav();

    const root = document.querySelector("#quizRoot");

    function showError(message) {
        root.innerHTML = `
            <div class="panel quiz-panel text-center">
                <h2 class="h4">Something went wrong</h2>
                <p class="muted-copy" id="onboardingError"></p>
                <button class="btn btn-primary mt-3" id="retryOnboarding">
                    Try again
                </button>
            </div>
        `;

        root.querySelector("#onboardingError").textContent = message;

        root.querySelector("#retryOnboarding")
            .addEventListener("click", () => location.reload());
    }

    async function startOnboarding() {
        try {
            root.innerHTML = `
                <div class="panel quiz-panel text-center">
                    <div class="spinner-border accent mb-3"></div>
                    <p class="muted-copy">Loading your questions...</p>
                </div>
            `;

            // Get questions from Laravel
            const questions = await api.getOnboardingQuestions();

            if (!Array.isArray(questions) || questions.length === 0) {
                throw new Error("No onboarding questions were found.");
            }

            mountQuiz({
                root,
                questions,
                mode: "server",
                title: "ONLINE SAFETY BASELINE",
                submitLabel: "Calculate my score",

                onComplete: async result => {
                    root.innerHTML = `
                        <div class="panel quiz-panel text-center">
                            <div class="spinner-border accent mb-3"></div>
                            <p class="muted-copy">
                                Calculating your safety score...
                            </p>
                        </div>
                    `;

                    try {
                        // Send answers to Laravel for scoring
                        const response = await api.submitOnboarding(
                            result.answers
                        );

                        const score = Number(response.score);

                        const rating =
                            score < 40 ? "Novice" :
                            score < 60 ? "Aware" :
                            score < 80 ? "Proficient" : "Expert";

                        root.innerHTML = `
                            <div class="panel result-panel text-center">
                                <div class="result-icon">
                                    <i class="bi bi-shield-check"></i>
                                </div>

                                <p class="eyebrow mt-3">
                                    ASSESSMENT COMPLETE
                                </p>

                                <h2 class="display-3 fw-bold accent">
                                    ${score}
                                    <small class="fs-5 muted-copy"> / 100</small>
                                </h2>

                                <h3 class="h4">${rating}</h3>

                                <p class="muted-copy">
                                    Your baseline is set. Complete the quest
                                    rooms to strengthen your security habits.
                                </p>

                                <a class="btn btn-primary mt-3"
                                   href="dashboard.html">
                                    Enter the Quest
                                    <i class="bi bi-arrow-right ms-1"></i>
                                </a>
                            </div>
                        `;

                    } catch (error) {
                        showError(error.message);
                    }
                }
            });

        } catch (error) {
            showError(error.message);
        }
    }

    if (root) {
        startOnboarding();
    }
}
