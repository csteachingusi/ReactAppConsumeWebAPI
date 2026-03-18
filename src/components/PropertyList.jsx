export default function PropertyList({
  properties,
  loading,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return <p>Loading properties...</p>;
  }

  if (!properties || properties.length === 0) {
    return <p>No properties found.</p>;
  }

  return (
    <div>
      <h2>All Properties</h2>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Address</th>
            <th>Unit</th>
            <th>Rent</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {properties.map((property) => (
            <tr key={property.propertyID}>
              <td>{property.propertyID}</td>
              <td>{property.propertyName}</td>
              <td>{property.address}</td>
              <td>{property.unitNumber}</td>
              <td>{property.monthlyRent}</td>
              <td>
                <button onClick={() => onEdit(property)}>Edit</button>
                <button
                  onClick={() => onDelete(property.propertyID)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}