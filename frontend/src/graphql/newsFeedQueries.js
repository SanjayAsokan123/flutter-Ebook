import { gql } from "@apollo/client";

/* -------- Get All News Feeds -------- */
export const GET_NEWS_FEEDS = gql`
  query GetNewsFeeds {
    newsFeeds {
      id
      title
      shortDescription
      fullDescription
      imageUrl
      timestamp
    }
  }
`;

/* -------- Add News Feed -------- */
export const ADD_NEWS_FEED = gql`
  mutation AddNewsFeed(
    $title: String!
    $shortDescription: String
    $fullDescription: String
    $imageUrl: String
  ) {
    addNewsFeed(
      title: $title
      shortDescription: $shortDescription
      fullDescription: $fullDescription
      imageUrl: $imageUrl
    ) {
      id
      title
      shortDescription
      fullDescription
      imageUrl
      timestamp
    }
  }
`;