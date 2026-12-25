import { setScore } from "./state.js";
import { api } from "./api.js";
import { requireAuth, renderNav, toast } from "./app.js";

if (requireAuth()) {
    renderNav();
    loadDashboard();
}

async function loadDashboard() {
    const grid = document.querySelector("#roomGrid");

    if (!grid) {
        console.error("roomGrid element was not found.");
        return;
    }

    grid.innerHTML = `
        <div class="col-12">
            <div class="panel p-4 text-center">Loading rooms...</div>
        </div>
    `;

    try {
        const [roomsData, progressData] = await Promise.all([
            api.getRooms(),
            api.getProgress()
        ]);

        const rooms = Array.isArray(roomsData.rooms)
            ? roomsData.rooms
            : [];

        const progress = Array.isArray(progressData.rooms)
            ? progressData.rooms
            : [];

        // Total score
        const score = Number(progressData.total_score ?? 0);
        const safeScore = Math.min(100, Math.max(0, score));
        setScore(safeScore);

        // Completed rooms
        const completedCount = progress.filter(
            room => room.completed
        ).length;

        // Update score elements safely
        const scoreElement = document.querySelector("#totalScore");
        const progressElement = document.querySelector("#scoreProgress");
        const completedElement = document.querySelector("#completedRooms");

        if (scoreElement) {
            scoreElement.textContent = `${safeScore}/100`;
        }

        if (progressElement) {
            progressElement.style.width = `${safeScore}%`;
            progressElement.setAttribute("aria-valuenow", safeScore);
        }

        if (completedElement) {
            completedElement.textContent =
                `Completed Rooms: ${completedCount}/4`;
        }

        // No rooms found
        if (rooms.length === 0) {
            grid.innerHTML = `
                <div class="col-12">
                    <div class="panel p-4 text-center">
                        No rooms are available right now.
                    </div>
                </div>
            `;
            return;
        }

        // Render room cards
        grid.innerHTML = rooms.map(room => {
            const roomNumber = Number(room.room_number);

            const roomProgress = progress.find(
                item => Number(item.id) === Number(room.id)
            );

            const done = roomProgress?.completed ?? false;

            const unlocked = roomNumber === 1 ||
                progress.some(item =>
                    Number(item.room_number) === roomNumber - 1 &&
                    item.completed
                );

            let statusText = "Locked";
            let statusClass = "secondary";
            let buttonText = "Locked";
            let buttonDisabled = true;

            if (done) {
                statusText = "Completed";
                statusClass = "success";
                buttonText = "Play Again";
                buttonDisabled = false;
            } else if (unlocked) {
                statusText = "Available";
                statusClass = "primary";
                buttonText = "Enter Room";
                buttonDisabled = false;
            }

            return `
                <div class="col-md-6 col-lg-3">
                    <div class="panel h-100 p-4 d-flex flex-column">

                        <div class="d-flex justify-content-between align-items-start mb-3">
                            <span class="fs-2">
                                <i class="bi bi-${escapeHTML(room.icon || "lock-fill")}"></i>
                            </span>

                            <span class="badge text-bg-${statusClass}">
                                ${statusText}
                            </span>
                        </div>

                        <p class="eyebrow mb-2">
                            ROOM ${roomNumber}
                        </p>

                        <h3 class="h5 fw-bold">
                            ${escapeHTML(room.title)}
                        </h3>

                        <p class="muted-copy">
                            ${escapeHTML(room.description || "")}
                        </p>

                        <div class="mt-auto">

                            <p class="small muted-copy">
                                Difficulty:
                                ${escapeHTML(room.difficulty || "Not specified")}
                            </p>

                            ${
                                done
                                    ? `<p class="small text-success">
                                        Best Score: ${Number(roomProgress?.best_percent ?? 0)}%
                                       </p>`
                                    : ""
                            }

                            <a
                                href="room.html?id=${encodeURIComponent(room.id)}"
                                class="btn btn-${unlocked ? "primary" : "secondary"} w-100 ${
                                    buttonDisabled ? "disabled" : ""
                                }"
                                ${buttonDisabled ? 'aria-disabled="true" tabindex="-1"' : ""}
                            >
                                ${buttonText}
                            </a>

                        </div>
                    </div>
                </div>
            `;
        }).join("");

    } catch (error) {
        console.error("Dashboard error:", error);

        grid.innerHTML = `
            <div class="col-12">
                <div class="panel p-4 text-center">
                    <h3 class="h5">Unable to load rooms</h3>
                    <p class="muted-copy">
                        ${escapeHTML(error.message)}
                    </p>
                    <button id="retryDashboard" class="btn btn-primary">
                        Try Again
                    </button>
                </div>
            </div>
        `;

        document
            .querySelector("#retryDashboard")
            ?.addEventListener("click", loadDashboard);
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}
