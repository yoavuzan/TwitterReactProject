import "./Tweet.css"
function Tweet({ user, text, date }) {
  // Make sure date is a Date object
  const formattedDate = date.toLocaleString() 

  return (
    <div className="tweet">
      <div className="tweet-header">
        <span className="tweet-user">{user}</span>
        <span className="tweet-date">{formattedDate}</span>
      </div>
      <div className="tweet-body">{text}</div>
    </div>
  );
}

export default Tweet;