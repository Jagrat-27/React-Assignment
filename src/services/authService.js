// Save registered user
export const registerUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

// Login validation
export const loginUser = (email, password) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.email === email && user.password === password) {
    localStorage.setItem("loggedIn", "true");
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem("loggedIn");
};

export const isAuthenticated = () => {
  return localStorage.getItem("loggedIn") === "true";
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const updateUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};
