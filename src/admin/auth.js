// DEMO AUTH — asli security nahi.
//
// Ye poora check browser me chalta hai aur credentials JS bundle me maujood
// hain, to koi bhi inhe dekh sakta hai. Iska maqsad sirf login *UI* aur
// protected-route ka flow dikhana hai. Asli app me:
//   - credentials kabhi client par nahi hote
//   - server session/JWT jaari karta hai
//   - har protected API call server par dobara verify hoti hai
const DEMO_USER = { username: "admin", password: "admin123", name: "Admin" };

// sessionStorage: tab band hote hi session khatam — demo ke liye theek hai.
const KEY = "eventms.admin.session";

export const DEMO_CREDENTIALS = {
  username: DEMO_USER.username,
  password: DEMO_USER.password,
};

export function getSession() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAuthed() {
  return getSession() !== null;
}

export function login(username, password) {
  const ok =
    username.trim().toLowerCase() === DEMO_USER.username &&
    password === DEMO_USER.password;

  if (!ok) return { ok: false, error: "Incorrect username or password." };

  const session = { name: DEMO_USER.name, username: DEMO_USER.username };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    // storage band ho to bhi is demo me aage badhne dein
  }
  return { ok: true, session };
}

export function logout() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
