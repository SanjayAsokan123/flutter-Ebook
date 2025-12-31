import { useQuery, useMutation } from "@apollo/client";
import {
  GET_ALL_DOCUMENTS,
} from "../../graphql/documentQueries";
import {
  VERIFY_DOCUMENT,
  DELETE_DOCUMENT,
} from "../../graphql/documentMutations";

export default function DocumentList() {
  const { data, loading, refetch } = useQuery(GET_ALL_DOCUMENTS);
  const [verifyDocument] = useMutation(VERIFY_DOCUMENT);
  const [deleteDocument] = useMutation(DELETE_DOCUMENT);

  if (loading) return <p>Loading documents...</p>;

  const documents = data.getAllDocuments;

  const handleVerify = async (id) => {
    await verifyDocument({ variables: { id } });
    refetch();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this document?")) return;
    await deleteDocument({ variables: { id } });
    refetch();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📄 Document Verification</h2>

      <table width="100%" border="1" cellPadding="8">
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Document</th>
            <th>Preview</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {documents.map((doc) => (
            <tr key={doc.id}>
              <td>
                {doc.user.name}
                <br />
                <small>{doc.user.email}</small>
              </td>
              <td>{doc.user.role}</td>
              <td>{doc.type}</td>
              <td>
                <a href={doc.url} target="_blank" rel="noreferrer">
                  View
                </a>
              </td>
              <td>
                {doc.uploaded ? "✅ Verified" : "⏳ Pending"}
              </td>
              <td>
                {!doc.uploaded && (
                  <button onClick={() => handleVerify(doc.id)}>
                    Verify
                  </button>
                )}
                <button
                  style={{ marginLeft: 10, color: "red" }}
                  onClick={() => handleDelete(doc.id)}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
