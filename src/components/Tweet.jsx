import "./Tweet.css";
function Tweet({ userName, content, date }) {
  // Make sure date is a Date object
  const formattedDate = date.toLocaleString();

  return (
    <div className="tweet">
      <div className="tweet-header">
        <span className="tweet-user">{userName}</span>
        <span className="tweet-date">{formattedDate}</span>
      </div>
      <div className="tweet-body">{content}</div>
    </div>
  );
}

export default Tweet;
