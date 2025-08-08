// src/pages/Signup.jsx
import { useDispatch } from "react-redux";
import { login } from "../app/features/userSlice";

function Signup() {
  const dispatch = useDispatch();

  const handleSignup = () => {
    // Oddiy test ma'lumot
    dispatch(login({ name: "New User", email: "newuser@mail.com" }));
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl mb-4">Sign Up</h1>
      <button
        onClick={handleSignup}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Sign Up
      </button>
    </div>
  );
}

export default Signup;
