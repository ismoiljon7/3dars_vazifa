function Image({ src, alt, title }) {
  return (
    <div className="border rounded shadow p-2">
      <img src={src} alt={alt} className="w-full h-48 object-cover" />
      <h3 className="mt-2 font-semibold">{title}</h3>
    </div>
  );
}

export default Image;
