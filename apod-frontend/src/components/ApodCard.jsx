import React from "react";

export default function ApodCard({ apod }) {
  return (
    <div style={{ marginTop: 20 }}>
      <h2>{apod.title}</h2>

      <img 
        src={apod.url} 
        alt="APOD" 
        style={{ width: "100%", borderRadius: 10 }} 
      />

      <p>{apod.explanation}</p>
    </div>
  );
}
