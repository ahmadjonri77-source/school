import { useState } from "react";
import { fetchLogin } from "../Api/Api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setName] = useState("");
  const [parol, setParol] = useState("");
   const navigate = useNavigate();
  async function handlelogin() {
    try {
      const res = await fetchLogin.post("auth/login", {
        username: username,
        password: parol,
      });
      const token = res.data?.accessToken;
      if (token) {
        localStorage.setItem("token", token);
        navigate("/dashboard");
      } else {
        throw new Error("No token received");
      }
      console.log(res.data?.accessToken);
    } catch (error) {
      alert("Xatolik yuz berdi.");
      console.log(error);
    }
  }

  return (
    <div className="flex justify-center items-center h-screen bg-[rgb(22,27,40)]">
      <div className="w-110 h-100 rounded-xl border border-[rgb(55,57,79)] p-8 flex flex-col justify-between items-left  bg-[rgb(27,32,45)]">
        <div>
          {" "}
          <h2 className="text-[24px] font-extrabold text-white">
            Xush kelibsiz!
          </h2>
          <p className="text-[16px] text-[rgb(145,157,181)] mt-2">
            Tizimga kirish uchun ma'lumotlarni kiriting
          </p>
        </div>
        <div>
          <p className="text-[14px] font-medium text-[rgb(145,157,181)]">
            Foydalanuvchi nomi
          </p>
          <input
            className="w-full h-10 border border-[rgb(69,71,94)] bg-[rgb(43,49,67)] outline-none pl-2 mt-2 text-[rgb(61,118,230)] text-[14px] placeholder:text-[rgb(101,107,120)] focus:border-[rgb(61,118,230)] rounded-xl "
            type="text"
            placeholder="username"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <p className="text-[14px] font-medium text-[rgb(145,157,181)]">
            Parol
          </p>
          <input
            className="focus:border-[rgb(61,118,230)] w-full h-10 border border-[rgb(69,71,94)] bg-[rgb(43,49,67)] outline-none pl-2 mt-2 text-[rgb(145,157,181)] text-[14px] placeholder:text-[rgb(101,107,120)] pb-2 placeholder:text-[30px] rounded-xl "
            type="password"
            placeholder="........"
            onChange={(e) => setParol(e.target.value)}
          />
        </div>
        <p className="text-red-500"></p>
        <button
          onClick={handlelogin}
          className="w-full h-10 bg-[rgb(61,118,230)] rounded-xl text-white hover:bg-[rgb(21,90,228)] cursor-pointer "
        >
          Kirish
        </button>
      </div>
    </div>
  );
}
