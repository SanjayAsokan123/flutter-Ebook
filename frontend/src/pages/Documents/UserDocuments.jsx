import { gql, useQuery } from "@apollo/client";

const GET_USER_DOCUMENTS = gql`
  query GetUserDocuments($userId: ID!) {
    getUserDocuments(userId: $userId) {
      id
      type
      url
      uploaded
    }
  }
`;

export default function UserDocuments({ userId }) {
  const { data, loading } = useQuery(GET_USER_DOCUMENTS, {
    variables: { userId },
  });

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h3>User Documents</h3>
      {data.getUserDocuments.map((doc) => (
        <div key={doc.id}>
          {doc.type} – {doc.uploaded ? "✅" : "❌"}
        </div>
      ))}
    </div>
  );
}
