import { useQuery, useMutation } from '@apollo/client/react';
import { GET_MY_DOCUMENTS, UPLOAD_DOCUMENT } from '../graphql/documentQueries';
import { useState } from 'react';
import '../styles/UserDocument.css';

function UserDocument() {
  const { loading, error, data, refetch } = useQuery(GET_MY_DOCUMENTS);
  const [uploadDocument] = useMutation(UPLOAD_DOCUMENT);
  const [file, setFile] = useState(null);
  const [type, setType] = useState('MARK_SHEET');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    try {
      await uploadDocument({
        variables: {
          input: {
            type,
            url: '', // Assuming URL is set after upload to Firebase
            fileName: file.name,
            fileSize: file.size,
            contentType: file.type,
            firebasePath: '', // Set after upload
          },
        },
      });
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data || !data.getMyDocuments) return <p>No data available</p>;

  return (
    <div className="user-document">
      <h1>My Documents</h1>
      <form onSubmit={(e) => { e.preventDefault(); handleUpload(); }}>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="MARK_SHEET">Mark Sheet</option>
          <option value="E_AADHAR">E-Aadhar</option>
          <option value="ID_PROOF">ID Proof</option>
          <option value="PASSPORT_PHOTO">Passport Photo</option>
          <option value="MEDICAL_CERTIFICATE">Medical Certificate</option>
        </select>
        <input type="file" onChange={handleFileChange} />
        <button type="submit">Upload</button>
      </form>
      <ul>
        {data.getMyDocuments.map((doc) => (
          <li key={doc.id}>
            <p>Type: {doc.type}</p>
            <p>File: {doc.fileName}</p>
            <p>Uploaded: {doc.uploaded ? 'Yes' : 'No'}</p>
            <a href={doc.url} target="_blank" rel="noopener noreferrer">View</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserDocument;