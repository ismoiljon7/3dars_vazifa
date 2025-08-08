// src/pages/Home.jsx
import { useState } from "react";
import Search from "../components/Search";
import ImageList from "../components/ImageList";

function Home() {
  const [images, setImages] = useState([]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Home Page</h1>
      <Search setImages={setImages} />
      <ImageList images={images} />
    </div>
  );
}

export default Home;
