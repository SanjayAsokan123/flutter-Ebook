import React, { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { ADD_NEWS_FEED, GET_NEWS_FEEDS } from "../graphql/newsFeedQueries";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "./../styles/AddNewsFeed.css";

const AddNewsFeed = () => {
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [addNewsFeed, { loading, error }] = useMutation(ADD_NEWS_FEED, {
    refetchQueries: [{ query: GET_NEWS_FEEDS }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    let imageUrl = "";
    if (imageFile) {
      try {
        const storage = getStorage();
        const storageRef = ref(storage, `news_images/${Date.now()}_${imageFile.name}`);
        await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(storageRef);
      } catch (err) {
        alert("Error uploading image: " + err.message);
        setUploading(false);
        return;
      }
    }

    try {
      await addNewsFeed({
        variables: { title, shortDescription, fullDescription, imageUrl },
      });
      // Reset form
      setTitle("");
      setShortDescription("");
      setFullDescription("");
      setImageFile(null);
      alert("News added successfully!");
    } catch (err) {
      alert("Error adding news: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="add-news-feed-container">
      <h2 className="add-news-feed-header">Add News Feed</h2>

      <form onSubmit={handleSubmit} className="add-news-feed-form">
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Short Description:</label>
          <textarea
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className="form-textarea"
          />
        </div>

        <div className="form-group">
          <label>Full Description:</label>
          <textarea
            value={fullDescription}
            onChange={(e) => setFullDescription(e.target.value)}
            className="form-textarea"
          />
        </div>

        <div className="form-group">
          <label>Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            className="form-input"
          />
        </div>

        <button type="submit" disabled={loading || uploading} className="submit-button">
          {loading || uploading ? "Processing..." : "Add News"}
        </button>

        {error && <p className="error-message">Error: {error.message}</p>}
      </form>
    </div>
  );
};

export default AddNewsFeed;