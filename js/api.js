const API_BASE = "https://api.freeprojectapi.com/api";
const HEADERS = { "Content-Type": "application/json" };

async function apiRequest(path, method = "GET", body = null) {
  const options = {
    method: method,
    headers: HEADERS
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(API_BASE + path, options);
  const text = await res.text();

  try {
    return JSON.parse(text);
  } catch (err) {
    return { result: res.ok, message: text };
  }
}