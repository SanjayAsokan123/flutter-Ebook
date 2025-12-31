import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_NEWS_FEEDS } from "../graphql/newsFeedQueries";
import "./../styles/NewsFeed.css";

const NewsFeed = () => {
  const { data, loading, error } = useQuery(GET_NEWS_FEEDS);

  if (loading) return <p className="loading-message">Loading news...</p>;
  if (error) return <p className="error-message">Error: {error.message}</p>;

  if (!data?.newsFeeds?.length) {
    return <p className="no-data-message">No news available.</p>;
  }

  return (
    <div className="news-feed-container">
      <h2 className="news-feed-header">News Feed</h2>
      <Link to="/add-news-feed" className="add-news-button">Add News</Link>

      {data.newsFeeds.map((news) => (
        <div key={news.id} className="news-card">
          <h3 className="news-title">{news.title}</h3>
          {news.imageUrl && (
            <img src={news.imageUrl} alt={news.title} className="news-image" />
          )}
          {news.shortDescription && (
            <p className="news-short-description">{news.shortDescription}</p>
          )}
          <button className="view-more-button">View More</button>
          <p className="news-timestamp">
            Posted: {new Date(news.timestamp).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default NewsFeed;