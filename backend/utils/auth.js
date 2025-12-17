export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};

export const isAdmin = () => {
  return localStorage.getItem("role") === "admin";
};

export const isUser = () => {
  return localStorage.getItem("role") === "user";
};
