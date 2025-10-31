import React, { useState, useEffect } from "react";

export default function UpdateDeleteFamilyMember({
  userId,
  selectedMember,
  onUpdateComplete,
  onDeleteComplete,
  onClose,
}) {
  const [formData, setFormData] = useState({
    id: 0,
    FirstName: "",
    LastName: "",
    Age: "",
    RelationId: "",
    Gender: "",
    DateOfBirth: "",
    HeightCM: "",
    WeightKG: "",
    BloodGroop: "",
    Address: "",
    UploadPhoto: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🟢 Pre-fill when member selected
  useEffect(() => {
    if (selectedMember) {
      setFormData({
        id: selectedMember.id || 0,
        FirstName: selectedMember.FirstName || "",
        LastName: selectedMember.LastName || "",
        Age: selectedMember.Age || "",
        RelationId: selectedMember.RelationId || "",
        Gender: selectedMember.Gender || "",
        DateOfBirth: selectedMember.DateOfBirth
          ? selectedMember.DateOfBirth.split("T")[0]
          : "",
        HeightCM: selectedMember.HeightCM || "",
        WeightKG: selectedMember.WeightKG || "",
        BloodGroop: selectedMember.BloodGroop || "",
        Address: selectedMember.Address || "",
        UploadPhoto: null,
      });
    }
  }, [selectedMember]);

  // 🟡 Handle input text/number/select change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🟡 Handle file upload
  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, UploadPhoto: e.target.files[0] }));
  };

  // 🟢 Handle Update
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = new FormData();
      payload.append("id", formData.id);
      payload.append("userId", userId);
      payload.append("FirstName", formData.FirstName.trim());
      payload.append("LastName", formData.LastName.trim());
      payload.append("Age", formData.Age);
      payload.append("RelationId", formData.RelationId);
      payload.append("Gender", formData.Gender.trim());
      payload.append("DateOfBirth", formData.DateOfBirth);
      payload.append("HeightCM", formData.HeightCM);
      payload.append("WeightKG", formData.WeightKG);
      payload.append("BloodGroop", formData.BloodGroop.trim());
      payload.append("Address", formData.Address.trim());
      if (formData.UploadPhoto) {
        payload.append("UploadPhoto", formData.UploadPhoto);
      }

      console.log("🟢 Sending Update Payload:", Object.fromEntries(payload));

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}Customer/FamilyMemberUpdate`,
        {
          method: "POST", // ✅ backend expects POST
          body: payload,
        }
      );

      console.log("🟢 Update API Status:", response.status);

      const resultText = await response.text();
      console.log("🟢 Update API Raw Response:", resultText);

      // 🟡 Try to parse JSON if possible
      let result;
      try {
        result = JSON.parse(resultText);
      } catch {
        result = resultText;
      }

      // ✅ Success check (supports both string or JSON)
      const isSuccess =
        (typeof result === "string" &&
          (result.toLowerCase().includes("success") ||
            result.toLowerCase().includes("true"))) ||
        (typeof result === "object" && result?.succeeded === true);

      if (isSuccess) {
        alert("✅ Family member updated successfully!");
        if (onUpdateComplete) onUpdateComplete(); // refresh parent list
        if (onClose) onClose(); // close modal
      } else {
        const errMsg =
          result?.messages?.[0] ||
          "⚠️ Update request sent, but backend didn’t confirm success.";
        setError(errMsg);
      }
    } catch (err) {
      console.error("❌ Update Error:", err);
      setError("Failed to update member! Please check console for details.");
    } finally {
      setLoading(false);
    }
  };

  // 🔴 Handle Delete
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}Customer/FamilyMemberDelete/${formData.id}`,
        { method: "GET" }
      );

      const resultText = await response.text();
      console.log("🟢 Delete API Response:", resultText);

      if (!response.ok) throw new Error("Failed to delete member");

      const isDeleted =
        resultText.toLowerCase().includes("success") ||
        resultText.toLowerCase().includes("true");

      if (isDeleted) {
        alert("🗑️ Member deleted successfully!");
        if (onDeleteComplete) onDeleteComplete();
        if (onClose) onClose();
      } else {
        setError("⚠️ Delete request sent but backend didn’t confirm success.");
      }
    } catch (err) {
      console.error("❌ Delete Error:", err);
      setError("Failed to delete member! Please check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="text-primary fw-bold mb-0">✏️ Update Family Member</h5>
        <button className="btn btn-outline-secondary btn-sm" onClick={onClose}>
          ❌ Close
        </button>
      </div>

      {error && <p className="text-danger fw-bold">{error}</p>}

      <form
        onSubmit={handleUpdate}
        className="p-4 border rounded shadow-sm bg-light"
      >
        <div className="row">
          {/* Text & Number Inputs */}
          {[
            { label: "First Name", name: "FirstName", type: "text" },
            { label: "Last Name", name: "LastName", type: "text" },
            { label: "Age", name: "Age", type: "number" },
            { label: "Height (cm)", name: "HeightCM", type: "number" },
            { label: "Weight (kg)", name: "WeightKG", type: "number" },
            { label: "Blood Group", name: "BloodGroop", type: "text" },
          ].map((field, i) => (
            <div key={i} className="col-md-6 mb-3">
              <label className="fw-semibold">{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                className="form-control"
                value={formData[field.name]}
                onChange={handleChange}
                required={["FirstName", "Age"].includes(field.name)}
              />
            </div>
          ))}

          {/* Gender */}
          <div className="col-md-6 mb-3">
            <label className="fw-semibold">Gender</label>
            <select
              name="Gender"
              className="form-control"
              value={formData.Gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Relation Id */}
          <div className="col-md-6 mb-3">
            <label className="fw-semibold">Relation Id</label>
            <input
              type="number"
              name="RelationId"
              className="form-control"
              value={formData.RelationId}
              onChange={handleChange}
            />
          </div>

          {/* Date of Birth */}
          <div className="col-md-6 mb-3">
            <label className="fw-semibold">Date of Birth</label>
            <input
              type="date"
              name="DateOfBirth"
              className="form-control"
              value={formData.DateOfBirth}
              onChange={handleChange}
            />
          </div>

          {/* Address */}
          <div className="col-md-12 mb-3">
            <label className="fw-semibold">Address</label>
            <textarea
              name="Address"
              className="form-control"
              rows="2"
              value={formData.Address}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* File Upload */}
          <div className="col-md-12 mb-3">
            <label className="fw-semibold">Upload Photo</label>
            <input
              type="file"
              name="UploadPhoto"
              className="form-control"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="d-flex gap-2 mt-3">
          <button
            type="submit"
            className="btn btn-primary w-50"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update"}
          </button>

          <button
            type="button"
            className="btn btn-danger w-50"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </form>
    </div>
  );
}
