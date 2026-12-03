const USERS_KEY = "skillcraft_users";
const SESSION_KEY = "skillcraft_session";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  username: string;
};

type StoredUser = SessionUser & { password: string };

const defaultAdmin: StoredUser = {
  id: "admin-skillcraft",
  name: "Skillcraft Admin",
  email: "skillcraft@gmail.com",
  username: "skillcraft",
  password: "12345654321",
};

function normalize(value: string) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function publicUser(user: StoredUser): SessionUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username || user.email.split("@")[0],
  };
}

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [defaultAdmin];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const users = raw ? (JSON.parse(raw) as StoredUser[]) : [];
    if (!Array.isArray(users)) return [defaultAdmin];
    const hasAdmin = users.some(
      (u) => u.email === defaultAdmin.email || u.username === defaultAdmin.username,
    );
    return hasAdmin ? users : [defaultAdmin, ...users];
  } catch {
    return [defaultAdmin];
  }
}

function writeUsers(users: StoredUser[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function ensureAdmin() {
  writeUsers(readUsers());
}

export function getSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
}

function setSession(user: StoredUser) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser(user)));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function findUser(emailOrUsername: string): StoredUser | undefined {
  const key = normalize(emailOrUsername);
  return readUsers().find(
    (u) => normalize(u.email) === key || normalize(u.username) === key,
  );
}

export type AuthResult =
  | { ok: true; user: SessionUser }
  | { ok: false; error: string };

export function login(emailOrUsername: string, password: string): AuthResult {
  const user = findUser(emailOrUsername);
  if (!user || user.password !== password) {
    return { ok: false, error: "Invalid email/username or password." };
  }
  setSession(user);
  return { ok: true, user: publicUser(user) };
}

export function register(payload: {
  name: string;
  email: string;
  password: string;
}): AuthResult {
  const cleanName = String(payload.name || "").trim();
  const cleanEmail = normalize(payload.email);
  const cleanPassword = String(payload.password || "");

  if (cleanName.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!cleanEmail.includes("@")) {
    return { ok: false, error: "Please enter a valid email." };
  }
  if (cleanPassword.length < 6) {
    return { ok: false, error: "Password must be at least 6 characters." };
  }
  if (findUser(cleanEmail)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const user: StoredUser = {
    id: "user-" + Date.now(),
    name: cleanName,
    email: cleanEmail,
    username: cleanEmail.split("@")[0],
    password: cleanPassword,
  };

  const users = readUsers();
  users.push(user);
  writeUsers(users);
  setSession(user);
  return { ok: true, user: publicUser(user) };
}

export function logout() {
  clearSession();
}