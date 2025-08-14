import { useState, useEffect } from "react";
import Tweet from "./Tweet";
import "./PostTweet.css";
const USER_NAME = "Yoav";

function PostTweet() {
  const [textArea, setTextArea] = useState("");
  const [listOfTweets, setlistOfTweets] = useState([]);
  
  useEffect(() => {
    const savedTweets = localStorage.getItem("tweets");
    if (savedTweets !== "[]") {
      console.log(JSON.parse(savedTweets))
      setlistOfTweets(JSON.parse(savedTweets));
    }
  }, []);
  
  useEffect(() => {
    localStorage.setItem("tweets", JSON.stringify(listOfTweets));
  }, [listOfTweets]);
  
  function addTweet() {
    if (textArea.trim()) {
      const tweet = { user: USER_NAME, text: textArea, date: new Date() };
      setlistOfTweets([...listOfTweets, tweet]);
      setTextArea("");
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
        <button className="tweetBtn" onClick={addTweet}>
          Tweet
        </button>
      </div>
      <div className="listOfTweet">
        {listOfTweets.map((t, index) => (
          <Tweet key={index} user={t.user} text={t.text} date={t.date} />
        ))}
      </div>
    </>
  );
}

export default PostTweet;
