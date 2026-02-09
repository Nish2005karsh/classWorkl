import React, { useState } from "react";
const Article = () => {
  const [text, setText] = useState("");
  const [fileData, setFileData] = useState("");
  const writeToFile = async () => {
    await fetch("http://localhost:5000/write", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: text }),
    });
  };

  const readFromFile = async () => {
    const res = await fetch("http://localhost:5000/read");
    const data = await res.json();
    setFileData(data.content);
  };

  return (
    <article>
      <h1>Fs Model for Node</h1>

      <input
        type="text"
        placeholder="Write something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={writeToFile}>FS write/create</button>
        <button onClick={readFromFile} style={{ marginLeft: "10px" }}>
          FS read
        </button>
      </div>

      <div style={{ marginTop: "10px", border: "1px solid #ccc", padding: "10px" }}>
        {fileData}
      </div>
    </article>
  );
};

export default Article;
