// src/pages/Login.jsx
import { useDispatch } from "react-redux";
import { login } from "../app/features/userSlice";

function Login() {
  const dispatch = useDispatch();

  const handleLogin = () => {
    // Bu yerda API orqali login bo‘lish mumkin, hozir test ma'lumot
    dispatch(login({ name: "Test User", email: "test@mail.com" }));
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl mb-4">Login Page</h1>
      <button
        onClick={handleLogin}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Log In
      </button>
    </div>
  );
}

export default Login;
