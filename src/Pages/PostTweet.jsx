import { useState, useEffect } from "react";
import Tweet from "../components/Tweet";
import "./PostTweet.css";
import { supabase } from "../data/supabaseClient";
import { useAuth } from "../auth/AuthContext";

function PostTweet() {
  const { activeUser, displayName } = useAuth();
  const [textArea, setTextArea] = useState("");
  const [listOfTweets, setListOfTweets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase
        .from("TweetUsers")
        .select("*")
        .order("date", { ascending: false });

      if (error) {
        console.error("Error fetching tweets:", error);
      } else {
        setListOfTweets(data);
      }
    }

    fetchData();

    // refresh every 10 seconds
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  async function addTweet() {
    if (!textArea.trim() || loading) return;

    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("TweetUsers")
        .insert([
          {
            date: new Date().toISOString(),
            userName: displayName || activeUser?.email || "Anonymous", //  use logged-in email
            content: textArea,
          },
        ])
        .select();

      if (error) {
        console.error("Error posting tweet:", error);
        return;
      }

      setListOfTweets((prev) => [data[0], ...prev]);
      setTextArea("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="continer-tweets">
      <p>
        Logged in as: <strong>{displayName || activeUser?.email}</strong>
      </p>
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
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .map((t, index) => (
            <Tweet
              key={index}
              userName={t.userName}
              content={t.content}
              date={t.date}
            />
          ))}
      </div>
    </div>
  );
}

export default PostTweet;
