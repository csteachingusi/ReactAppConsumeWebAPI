export default function PropertyForm({
  form,
  isEditing,
  saving,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>{isEditing ? "Edit Property" : "Add Property"}</h2>

      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Property Name:{" "}
            <input
              type="text"
              name="propertyName"
              value={form.propertyName}
              onChange={onChange}
              required
            />
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            Address:{" "}
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={onChange}
            />
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            Unit Number:{" "}
            <input
              type="text"
              name="unitNumber"
              value={form.unitNumber}
              onChange={onChange}
            />
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            Monthly Rent:{" "}
            <input
              type="number"
              name="monthlyRent"
              step="0.01"
              value={form.monthlyRent}
              onChange={onChange}
            />
          </label>
        </div>

        <button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : isEditing
            ? "Update Property"
            : "Add Property"}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}