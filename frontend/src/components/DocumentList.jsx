import { useQuery } from '@apollo/client/react';
import { GET_ALL_DOCUMENTS } from '../graphql/documentQueries';
import { Link } from 'react-router-dom';
import '../styles/DocumentList.css';

function DocumentList() {
  const { loading, error, data } = useQuery(GET_ALL_DOCUMENTS);

  if (loading) return <p className="loading-message">Loading...</p>;
  if (error) return <p className="error-message">Error: {error.message}</p>;
  if (!data || !data.getAllDocuments) return <p className="error-message">No data available</p>;

  return (
    <div className="document-list">
      <h1>All Documents</h1>
      <ul>
        {data.getAllDocuments.map((doc) => (
          <li key={doc.id}>
            <p>User: {doc.user.name} ({doc.user.email})</p>
            <p>Type: {doc.type}</p>
            <p>File: {doc.fileName}</p>
            <p>Uploaded: {doc.uploaded ? 'Yes' : 'No'}</p>
            <p>Size: {doc.fileSize} bytes</p>
            <a href={doc.url} target="_blank" rel="noopener noreferrer">View</a>
          </li>
        ))}
      </ul>
      <Link to="/user-documents">My Documents</Link>
    </div>
  );
}

export default DocumentList;