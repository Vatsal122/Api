import API from "@/lib/api";

export const loginUser = async (
  username: string,
  password: string
) => {

  const res = await API.post("login/", {
    username,
    password,
  });

  console.log("LOGIN RESPONSE:", res.data);


  const token =
    res.data.token ||
    res.data.key ||
    res.data.auth_token;

  if (!token) {
    console.error("Token missing!", res.data);
    throw new Error("Token not received");
  }


  localStorage.setItem("odnix_token", token);

  console.log("TOKEN SAVED:", token);

  return res.data;
};
export const logoutUser = async () => {

  try {

    await API.post("logout/");

  } catch (err) {

    console.log("Logout error but clearing token");

  }

  
  localStorage.removeItem("odnix_token");
};