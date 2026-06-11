"use client";
import { useState, useEffect } from "react";
export default function Home() {
  const [message, setMessage] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setMessage(e.target.value);
  }
  async function addFeedback() {
    // console.log(message);
    console.log(JSON.stringify(message));
    fetch("http://localhost:3000/api/feedbacks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
    });
    setMessage("");
    getFeedbacks();
  }
  async function getFeedbacks() {
    fetch("http://localhost:3000/api/feedbacks", {
      method: "GET",
    })
      .then((res) => res.json())
      .then((data) => {
        setFeedbacks(data.feedbacks);
      });
  }
  async function deleteFeedback(id: number) {
    console.log(id);
    fetch("http://localhost:3000/api/feedbacks", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(Number(id)),
    });
    getFeedbacks();
  }

  useEffect(() => {
    getFeedbacks();
  }, []);
  return (
    <div>
      <input
        type="text"
        value={message}
        placeholder="Write your feedback"
        onChange={handleChange}
      />
      <br />
      <br />
      <button onClick={addFeedback}>Add Feedback</button>
      <br />
      <br />
      <h2>Feedbacks:</h2>
      {feedbacks.map((feedback: { id: number; message: string }) => (
        <div key={feedback.id}>
          <p>
            {feedback.message}
            <span> </span>
            <button onClick={() => deleteFeedback(feedback.id)}>Delete</button>
          </p>
        </div>
      ))}
    </div>
  );
}
