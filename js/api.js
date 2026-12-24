
/**
 * API service connected to Laravel backend.
 */

import {
  setUser,
  setOnboardingScore,
  clearSession
} from "./state.js";

const API_URL = "http://127.0.0.1:8000/api";
const TOKEN_KEY = "csq_auth_token";

const getToken = () => localStorage.getItem(TOKEN_KEY);

async function request(endpoint, options = {}) {
  const token = getToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || "Something went wrong. Please try again."
    );
  }

  return data;
}

export const api = {

  // POST /api/register
  async signup({ name, email, password }) {
    const data = await request("/register", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        password,
        password_confirmation: password
      })
    });

    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);

    return {
      user: data.user,
      needsOnboarding: true
    };
  },

  // POST /api/login
  async login({ email, password }) {
    const data = await request("/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);

    return {
      user: data.user
    };
  },

  // POST /api/logout
  async logout() {
    try {
      if (getToken()) {
        await request("/logout", {
          method: "POST"
        });
      }
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      clearSession();
    }

    return { ok: true };
  },

  // GET /api/user
  async getUser() {
    if (!getToken()) {
      return null;
    }

    try {
      const data = await request("/user");
      setUser(data.user);
      return data.user;
    } catch (error) {
      if (error.message.includes("Unauthenticated")) {
        localStorage.removeItem(TOKEN_KEY);
        clearSession();
      }

      throw error;
    }
  },

  // GET /api/quizzes/onboarding
  async getOnboardingQuestions() {
    const data = await request("/quizzes/onboarding");
    return data.questions;
  },


async getProgress() {
    return await request("/progress");
},


  // POST /api/scores
  async submitOnboarding(answers) {
    const data = await request("/scores", {
      method: "POST",
      body: JSON.stringify({ answers })
    });

    setOnboardingScore(data.score, answers);

    return data;
  },

  // GET /api/rooms
  async getRooms() {
    return await request("/rooms");
  },

  // GET /api/rooms/{id}
  async getRoom(id) {
    return await request(`/rooms/${id}`);
  },

  // POST /api/rooms/{id}/attempts
  async submitRoomAttempt(roomId, answers) {
    return await request(`/rooms/${roomId}/attempts`, {
      method: "POST",
      body: JSON.stringify({ answers })
    });
  },

  // Submit onboarding or room quiz
  async submitQuiz(payload) {
    if (payload.type === "onboarding") {
      return await this.submitOnboarding(payload.answers);
    }

    if (payload.type === "room") {
      return await this.submitRoomAttempt(
        payload.roomId,
        payload.answers
      );
    }

    throw new Error("Unknown quiz type.");
  }
};

// Legacy compatibility
export function rememberDemoCredentials(user) {
  // Credentials are managed by Laravel.
}
