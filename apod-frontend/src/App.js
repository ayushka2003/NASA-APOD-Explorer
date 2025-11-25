import axios from "axios";
import { useState } from "react";

function App() {
  const [date, setDate] = useState("");
  const [data, setData] = useState(null);

  const fetchApod = async () => {
    try {
      const res = await axios.get(`http://localhost:8081/api/apod/${date}`);
      setData(res.data);
    } catch (err) {
      console.error("Failed to fetch APOD", err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F2F4F8",
        display: "flex",
        justifyContent: "center",
        paddingTop: "40px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "500px",
          background: "#ffffff",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
          NASA APOD
        </h1>

        {/* Date Input */}
        <input
          type="date"
          onChange={(e) => setDate(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "15px",
            fontSize: "16px",
          }}
        />

        {/* Button */}
        <button
          onClick={fetchApod}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          Fetch
        </button>

        {data && (
          <>
            <h2 style={{ textAlign: "center" }}>{data.title}</h2>

            {/* Image */}
            <img
              src={data.url}
              alt=""
              style={{
                width: "100%",
                borderRadius: "10px",
                marginTop: "10px",
                marginBottom: "15px",
              }}
            />

            <p style={{ lineHeight: "1.6", textAlign: "justify" }}>
              {data.explanation}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
