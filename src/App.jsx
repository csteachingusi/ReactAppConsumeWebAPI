import { useEffect, useState } from "react";
import {
  createProperty,
  deleteProperty,
  getAllProperties,
  updateProperty,
} from "./api";
import PropertyForm from "./components/PropertyForm";
import PropertyList from "./components/PropertyList";

const emptyForm = {
  propertyID: null,
  propertyName: "",
  address: "",
  unitNumber: "",
  monthlyRent: "",
};

export default function App() {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadProperties() {
    try {
      setLoading(true);
      setError("");
      const data = await getAllProperties();
      setProperties(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProperties();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleEdit(property) {
    setForm({
      propertyID: property.propertyID,
      propertyName: property.propertyName ?? "",
      address: property.address ?? "",
      unitNumber: property.unitNumber ?? "",
      monthlyRent: property.monthlyRent ?? "",
    });
    setIsEditing(true);
  }

  function handleCancel() {
    setForm(emptyForm);
    setIsEditing(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const payload = {
        propertyID: form.propertyID,
        propertyName: form.propertyName,
        address: form.address,
        unitNumber: form.unitNumber,
        monthlyRent: Number(form.monthlyRent),
      };

      if (isEditing) {
        await updateProperty(form.propertyID, payload);
      } else {
        delete payload.propertyID;
        await createProperty(payload);
      }

      setForm(emptyForm);
      setIsEditing(false);
      await loadProperties();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    try {
      setError("");
      await deleteProperty(id);
      await loadProperties();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial", maxWidth: "900px" }}>
      <h1>Property Manager</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <PropertyForm
        form={form}
        isEditing={isEditing}
        saving={saving}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />

      <PropertyList
        properties={properties}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}