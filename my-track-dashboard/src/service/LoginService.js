import http from "./AxiosContext";

// The backend sets httpOnly auth cookies on login and clears them on logout;
// no tokens are handled in JS here.
const create = (data) => {
  return http.post("/user/login", data);
};

const logout = () => {
  return http.post("/user/logout");
};

export default {
  create,
  logout,
};
