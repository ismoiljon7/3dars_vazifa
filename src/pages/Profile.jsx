// src/pages/Profile.jsx
import { useSelector } from "react-redux";

function Profile() {
  const { user } = useSelector((state) => state.user);

  if (!user) {
    return <p className="p-4">No user logged in</p>;
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl mb-4">Profile Page</h1>
      <p className="mb-2">Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default Profile;
  