import { useState, useEffect } from "react";

export default function CreateFamilyMembers({ onSuccess }) {
  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const userId = parseInt(
    user?.id || user?.userId || user?.UserId || user?.UserID || 0
  );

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

  const [relations, setRelations] = useState([]); // ✅ Relations list
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch Relations from API
  useEffect(() => {
    const fetchRelations = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}MasterAPI/GetAllRelations`
        );
        if (!response.ok) throw new Error("Failed to load relations");
        const data = await response.json();
        setRelations(data);
      } catch (error) {
        console.error("❌ Error fetching relations:", error);
      }
    };
    fetchRelations();
  }, []);

  // 🔹 Handle text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Handle file input
  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, UploadPhoto: e.target.files[0] }));
  };

  // 🔹 Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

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

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}Customer/FamilyMemberInsert`,
        {
          method: "POST",
          body: payload,
        }
      );

      if (!response.ok) throw new Error("Failed to create family member");

      const result = await response.json();
      console.log("✅ API Response:", result);
      alert("Family member created successfully!");

      setFormData({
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

      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("❌ Error creating family member:", error);
      alert("Error creating family member. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Form JSX
  return (
    <div className="container mt-4 mb-5">
      <h5 className="text-success fw-bold mb-4">👨‍👩‍👧 Add Family Member</h5>

      <form
        onSubmit={handleSubmit}
        className="p-4 border rounded shadow-sm bg-light"
      >
        <div className="row">
          {/* Input Fields */}
          {[
            { label: "First Name", name: "FirstName", type: "text" },
            { label: "Last Name", name: "LastName", type: "text" },
            { label: "Age", name: "Age", type: "number" },
            { label: "Height (cm)", name: "HeightCM", type: "number" },
            { label: "Weight (kg)", name: "WeightKG", type: "number" },
            { label: "Blood Group", name: "BloodGroop", type: "text" },
          ].map((field, i) => (
            <div key={i} className="col-md-6 mb-3">
              <label>{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                className="form-control"
                value={formData[field.name]}
                onChange={handleChange}
                required={field.name === "FirstName" || field.name === "Age"}
              />
            </div>
          ))}

          {/* Gender Dropdown */}
          <div className="col-md-6 mb-3">
            <label>Gender</label>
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

          {/* ✅ Relation Dropdown */}
          <div className="col-md-6 mb-3">
            <label>Relation</label>
            <select
              name="RelationId"
              className="form-control"
              value={formData.RelationId}
              onChange={handleChange}
              required
            >
              <option value="">Select Relation</option>
              {relations.length > 0 ? (
                relations.map((relation) => (
                  <option key={relation.id} value={relation.id}>
                    {relation.relationName}
                  </option>
                ))
              ) : (
                <option disabled>Loading relations...</option>
              )}
            </select>
          </div>

          {/* Date of Birth */}
          <div className="col-md-6 mb-3">
            <label>Date of Birth</label>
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
            <label>Address</label>
            <textarea
              name="Address"
              className="form-control"
              rows="2"
              value={formData.Address}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* Photo */}
          <div className="col-md-12 mb-3">
            <label>Upload Photo</label>
            <input
              type="file"
              name="UploadPhoto"
              className="form-control"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-success w-100 mt-3"
          disabled={loading}
        >
          {loading ? "Saving..." : "Create Family Member"}
        </button>
      </form>
    </div>
  );
}
