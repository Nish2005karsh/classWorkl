import React, { useState } from "react";

const MiddlePart = () => {
  const [result, setResult] = useState("");
  const fetchData = async (endpoint) => {
    try {
      const res = await fetch(`http://localhost:5000/${endpoint}`);
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2)); // pretty-print JSON
    } catch (err) {
      setResult("Error fetching data: " + err.message);
    }
  };

  return (
    <article>
      <h1>OS Model</h1>

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => fetchData("userinfo")}>Userinfo</button>
        <button style={{ marginLeft: "10px" }} onClick={() => fetchData("hostname")}>
          HostName
        </button>
        <button style={{ marginLeft: "10px" }} onClick={() => fetchData("total-memory")}>
          Total Memory
        </button>
        <button style={{ marginLeft: "10px" }} onClick={() => fetchData("free-memory")}>
          Free Memory
        </button>
        <button style={{ marginLeft: "10px" }} onClick={() => fetchData("user-info")}>
          User Info
        </button>
      </div>

      <div
        style={{
          marginTop: "10px",
          border: "1px solid #ccc",
          padding: "10px",
          whiteSpace: "pre-wrap",
        }}
      >
        {result}
      </div>
    </article>
  );
};

export default MiddlePart;