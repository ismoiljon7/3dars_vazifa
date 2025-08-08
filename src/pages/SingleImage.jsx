// src/pages/SingleImage.jsx
import { useParams } from "react-router-dom";

function SingleImage() {
  const { id } = useParams();

  // Bu yerda API orqali ma'lumot olish mumkin
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl mb-4">Single Image Page</h1>
      <p>Image ID: {id}</p>
      <img
        src={`https://source.unsplash.com/${id}`}
        alt="Selected"
        className="mt-4 max-w-lg rounded shadow"
      />
    </div>
  );
}

export default SingleImage;
