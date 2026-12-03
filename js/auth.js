(function () {
  const USERS_KEY = "skillcraft_users";
  const SESSION_KEY = "skillcraft_session";

  const defaultAdmin = {
    id: "admin-skillcraft",
    name: "Skillcraft Admin",
    email: "skillcraft@gmail.com",
    username: "skillcraft",
    password: "12345654321",
  };

  function readUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const users = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(users)) return [defaultAdmin];
      const hasAdmin = users.some(
        (u) => u.email === defaultAdmin.email || u.username === defaultAdmin.username,
      );
      return hasAdmin ? users : [defaultAdmin, ...users];
    } catch {
      return [defaultAdmin];
    }
  }

  function writeUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function normalize(value) {
    return String(value || "")
      .trim()
      .toLowerCase();
  }

  function publicUser(user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username || user.email.split("@")[0],
    };
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser(user)));
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function findUser(emailOrUsername) {
    const key = normalize(emailOrUsername);
    return readUsers().find(
      (u) => normalize(u.email) === key || normalize(u.username) === key,
    );
  }

  function login(emailOrUsername, password) {
    const user = findUser(emailOrUsername);
    if (!user || user.password !== password) {
      return { ok: false, error: "Invalid email/username or password." };
    }
    setSession(user);
    return { ok: true, user: publicUser(user) };
  }

  function register({ name, email, password }) {
    const cleanName = String(name || "").trim();
    const cleanEmail = normalize(email);
    const cleanPassword = String(password || "");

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

    const user = {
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

  function logout() {
    clearSession();
  }

  // Ensure admin exists on first load
  writeUsers(readUsers());

  window.SkillcraftAuth = {
    login,
    register,
    logout,
    getSession,
    findUser,
  };
})();
