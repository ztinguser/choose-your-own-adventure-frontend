import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

function getSessionId() {
  const match = document.cookie.match(/(?:^|;\s*)session_id=([^;]*)/);
  return match ? match[1] : null;
}

function setSessionId(value) {
  document.cookie = `session_id=${value}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
}

api.interceptors.request.use((config) => {
  const sid = getSessionId();
  if (sid) {
    config.headers['X-Session-Id'] = sid;
  }
  return config;
});

api.interceptors.response.use((response) => {
  const sid = response.headers['x-session-id'];
  if (sid) {
    setSessionId(sid);
  }
  return response;
});

export async function createStory(theme) {
  const { data } = await api.post('/stories/create', { theme });
  return data;
}

export async function getJob(jobId) {
  const { data } = await api.get(`/jobs/${jobId}`);
  return data;
}

export async function getStory(storyId) {
  const { data } = await api.get(`/stories/${storyId}/complete`);
  return data;
}

export default api;
