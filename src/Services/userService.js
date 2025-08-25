import apiClient from "../utils/api-client-";
import { jwtDecode } from "jwt-decode";

let tokenName = "token";
export async function signup(user, profile) {
  let body = new FormData();
  body.append("name", user.name);
  body.append("email", user.email);
  body.append("password", user.password);
  body.append("deliveryAddress", user.deliveryAddress);
  body.append("profilePic", profile);

  let { data } = await apiClient.post("/user/signup", body);
  localStorage.setItem(tokenName, data.token);
}

export async function login(user) {
  let { data } = await apiClient.post("/user/login", user);
  localStorage.setItem(tokenName, data.token);
}

export function logout() {
  localStorage.removeItem(tokenName);
}

export function getUser() {
  try {
    let jwt = localStorage.getItem(tokenName);
    return jwtDecode(jwt);
  } catch (error) {
    return null;
  }
}

export function getJwt() {
  return localStorage.getItem(tokenName);
}
