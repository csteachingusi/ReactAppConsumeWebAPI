const API_BASE = "https://localhost:7239/api/Properties";
// or "http://localhost:5245/api/Properties"

export async function getAllProperties() {
  const response = await fetch(API_BASE);

  if (!response.ok) {
    throw new Error(`Failed to fetch properties: ${response.status}`);
  }

  return response.json();
}

export async function getPropertyById(id) {
  const response = await fetch(`${API_BASE}/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch property ${id}: ${response.status}`);
  }

  return response.json();
}

export async function createProperty(property) {
  const response = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(property),
  });

  if (!response.ok) {
    throw new Error(`Failed to create property: ${response.status}`);
  }

  return response.json();
}

export async function updateProperty(id, property) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(property),
  });

  if (!response.ok) {
    throw new Error(`Failed to update property ${id}: ${response.status}`);
  }
}

export async function deleteProperty(id) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Failed to delete property ${id}: ${response.status}`);
  }
}