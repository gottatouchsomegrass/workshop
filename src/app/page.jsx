"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const upload = async () => {
    if (!file) return;

    const res = await fetch(`/api/upload-url?fileType=${file.type}`);
    const data = await res.json();

    // PUT request to s3 with the signed url
    // console.log(data.url);
    await fetch(data.url, {
      method: "PUT",
      headers: {
        "Content-Type": file.type,
      },
      body: file,
    });

    // get pre signed url to access img
    const res2 = await fetch(`/api/get-image-url?key=${data.fileName}`);
    const { url } = await res2.json();
    setImageUrl(url);

    alert("uploaded successfully");
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-sky-300 gap-4">
      <input
        className="p-2 border rounded text-black"
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button className="bg-blue-500 text-white p-2 rounded" onClick={upload}>
        Upload File
      </button>
      {imageUrl && (
        <img src={imageUrl} alt="Uploaded Image" className="mt-4 max-w-xs" />
      )}
      {/* or use Image tag, i have provided the config in next.config.mjs */}
    </div>
  );
}
