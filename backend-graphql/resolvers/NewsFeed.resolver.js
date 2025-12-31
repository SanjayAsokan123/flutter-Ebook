import NewsFeed from "../models/NewsFeed.model.js";

export default {
  Query: {
    newsFeeds: () => NewsFeed.find().sort({ timestamp: -1 }),
  },

  Mutation: {
    addNewsFeed: async (_, args) => {
      return NewsFeed.create(args);
    },
  },
};