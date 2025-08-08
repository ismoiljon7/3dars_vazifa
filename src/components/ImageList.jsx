import Image from "./Image";

function ImageList({ images }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {images.map((img, index) => (
        <Image key={index} src={img.src} alt={img.alt} title={img.title} />
      ))}
    </div>
  );
}

export default ImageList;
