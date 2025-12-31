export default `
  type NewsFeed {
    id: ID!
    title: String!
    shortDescription: String
    fullDescription: String
    imageUrl: String
    timestamp: String
  }

  extend type Query {
    newsFeeds: [NewsFeed]
  }

  extend type Mutation {
    addNewsFeed(
      title: String!
      shortDescription: String
      fullDescription: String
      imageUrl: String
    ): NewsFeed
  }
`;