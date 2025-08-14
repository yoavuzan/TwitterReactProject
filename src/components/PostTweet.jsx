import { useState, useEffect } from "react";
import Tweet from "./Tweet";
import "./PostTweet.css";
import axios from "axios";

const URL = "https://uckmgdznnsnusvmyfvsb.supabase.co/rest/v1/Tweets";
const APIKEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVja21nZHpubnNudXN2bXlmdnNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0ODU5NjAsImV4cCI6MjA3MDA2MTk2MH0.D82S0DBivlsXCCAdpTRB3YqLqTOIP7MUj-p1R8Lj9Jo";
const USER_NAME = "Yoav";

function PostTweet() {
  const [textArea, setTextArea] = useState("");
  const [listOfTweets, setlistOfTweets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get(`${URL}?apikey=${APIKEY}`);
        setlistOfTweets(response.data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    }

    fetchData();
  }, []);

  async function addTweet() {
    if (!textArea.trim() || loading) return;

    const tweet = {
      userName: USER_NAME,
      content: textArea,
      date: new Date().toISOString(),
    };
    try {
      setLoading(true);

      const response = await axios.post(`${URL}?select=*`, [tweet], {
        headers: {
          apikey: APIKEY,
          Authorization: `Bearer ${APIKEY}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
      });

      const insertedTweet = response.data[0];
      if (insertedTweet) {
        setlistOfTweets((prev) => [insertedTweet, ...prev]);
      }
      setTextArea("");
    } catch (error) {
      console.error(
        "Error posting tweet:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="newTweet">
        <textarea
          name="tweeTxt"
          className="tweeTxt"
          onChange={(e) => setTextArea(e.target.value)}
          value={textArea}
          placeholder="What’s on your mind?"
        ></textarea>
        <button
          className="tweetBtn"
          onClick={addTweet}
          disabled={loading || !textArea.trim()}
        >
          {loading ? "Posting..." : "Tweet"}
        </button>
      </div>
      <div className="listOfTweet">
        {listOfTweets
          .sort((a, b) => new Date(b.date) - new Date(a.date)) // sort by date descending
          .map((t, index) => (
            <Tweet
              key={index}
              userName={t.userName}
              content={t.content}
              date={t.date}
            />
          ))}
      </div>
    </>
  );
}

export default PostTweet;

// useEffect(() => {
//   const savedTweets = localStorage.getItem("tweets");
//   if (savedTweets !== "[]") {
//     setlistOfTweets(JSON.parse(savedTweets));
//   }
// }, []);

// useEffect(() => {
//   localStorage.setItem("tweets", JSON.stringify(listOfTweets));
// }, [listOfTweets]);
