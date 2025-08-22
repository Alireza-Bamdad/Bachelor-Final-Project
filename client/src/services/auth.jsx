// src/auth.js
import { http } from "./http.js";

export const registerOtpBegin = async (phone) => {
  const { data } = await http.post("/auth/register-otp-begin", { phone });
  return data; 
};

export const registerOtpCheck = async (phone, otp) => {
  const { data } = await http.post("/auth/register-otp-check", { phone, otp });
  return data; 
};

export const registerOtpComplete = async (signupToken, payload) => {
  const headers = { Authorization: `Bearer ${signupToken}` };

  return http.post("/auth/register-otp-complete", payload, {
    headers,
    transformRequest: [(data, hdrs) => {
      return JSON.stringify(data);
    }],
  }).then(r => r.data);
};

export const login = async(phone , password)=>{
  const data = await http.post("/auth/login" , {phone , password});
  return data
}

export const forgotPassword = async (phone)=>{
  const data = await http.post("/auth/forgot-password", {phone});
  return data;
}

export const verifyOtp = async (phone, otp)=>{
  const data = await http.post("/auth/verify-otp", {phone, otp});
  return data;
}

export const updatePassword = async (token , newPassword)=>{
  const headers = { Authorization: `Bearer ${token}` };

  const data = await http.post("/auth/update-password", {token , newPassword}, {headers});
  return data;
}

export const logOut = async ()=>{
  const res = await http.post("/auth/logout");
  return res;
}