/* eslint-disable no-unreachable */
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import CreateFamilyMembers from "./createFamilyMembers";
import UpdateDeleteFamilyMember from "./UpdateFamilyMember";
import {
  FaWallet,
  FaShoppingBag,
  FaMapMarkerAlt,
  FaUsers,
  FaQuestionCircle,
  FaFileContract,
  FaInfoCircle,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const [activeSection, setActiveSection] = useState("profile");
  const [address, setAddress] = useState([]);
  const [loadingAddress, setLoadingAddress] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [familyMembers, setFamilyMembers] = useState([]);
  const [loadingFamily, setLoadingFamily] = useState(false);
  const [showFamilyForm, setShowFamilyForm] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const userId = parseInt(
    user?.id || user?.userId || user?.UserId || user?.UserID || 0
  );

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("medarphaUser");
    window.location.href = "/SignIn";
  };

  // ✅ Fetch Address when activeSection === address
  useEffect(() => {
    if (activeSection === "address" && userId) fetchAddress();
  }, [activeSection, userId]);

  // ✅ Fetch Family when activeSection === family
  useEffect(() => {
    if (activeSection === "family" && userId) fetchFamilyMembers();
  }, [activeSection, userId]);

  // ✅ Fetch Family Members
  const fetchFamilyMembers = async () => {
    try {
      setLoadingFamily(true);
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}Customer/GetFamilyMemberByUserId/${userId}`
      );
      const data = await response.json();
      console.log("Family Members:", data);
      setFamilyMembers(data);
    } catch (error) {
      console.error("Error fetching family members:", error);
      setError("Failed to load family members");
    } finally {
      setLoadingFamily(false);
    }
  };

  // ✅ Fetch Address
  const fetchAddress = async () => {
    try {
      setLoadingAddress(true);
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/Customer/GetUserAddressByUserId/${userId}`
      );
      const text = await response.text();
      let data = [];
      try {
        data = JSON.parse(text);
      } catch {
        console.warn("⚠️ Non-JSON response:", text);
      }

      if (Array.isArray(data)) setAddress(data);
      else if (data && typeof data === "object") setAddress([data]);
      else setAddress([]);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Unable to load address. Please try again later.");
    } finally {
      setLoadingAddress(false);
    }
  };

  // ✅ Address Add
  const [formData, setFormData] = useState({
    AddressTitle: "",
    FaltHousNumber: "",
    Street: "",
    Locality: "",
    Pincode: "",
    AddressTypeID: 1,
  });

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!userId) {
      alert("User ID not found. Please log in again.");
      return;
    }

    const payload = {
      userAddress: {
        addressTypeID: Number(formData.AddressTypeID),
        userId: Number(userId),
        addressTitle: formData.AddressTitle.trim(),
        faltHousNumber: formData.FaltHousNumber.trim(),
        street: formData.Street.trim(),
        locality: formData.Locality.trim(),
        pincode: formData.Pincode.trim().replace(/[^\d]/g, ""),
      },
    };

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}Customer/UserAddressesInsert`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const text = await response.text();
      let result = {};
      try {
        result = JSON.parse(text);
      } catch {
        console.warn("⚠️ Could not parse JSON:", text);
      }

      if (response.ok && (result?.succeeded || result?.Succeeded)) {
        alert("✅ Address added successfully!");
        setShowForm(false);
        setFormData({
          AddressTitle: "",
          FaltHousNumber: "",
          Street: "",
          Locality: "",
          Pincode: "",
          AddressTypeID: 1,
        });
        fetchAddress();
      } else {
        alert("❌ Failed to add address.");
      }
    } catch (error) {
      console.error("Insert error:", error);
      alert("❌ Something went wrong. Please try again later.");
    }
  };

  // ✅ Family relation map
  const relationMap = {
    1: "Father",
    2: "Mother",
    3: "Wife",
    4: "Husband",
    5: "Son",
    6: "Daughter",
    7: "Brother",
    8: "Sister",
  };

  // ✅ Handle update click
  const handleEditClick = (member) => {
    // 🟢 Fixed spelling + added photoUrl mapping
    const normalizedMember = {
      id: member.id,
      FirstName: member.firstName || "",
      LastName: member.lastName || "",
      Age: member.age || "",
      RelationId: member.relationId || "",
      Gender: member.gender || "",
      DateOfBirth: member.dateOfBirth || "",
      HeightCM: member.heightCM || "",
      WeightKG: member.weightKG || "",
      BloodGroup: member.bloodGroup || "", // ✅ fixed spelling
      Address: member.address || "",
      PhotoUrl: member.photoUrl || "", // ✅ added photo field
    };
    setSelectedMember(normalizedMember);
  };

  // ✅ Close update form
  const handleCloseForm = () => setSelectedMember(null);

  // ✅ Section Renderer
  const renderSection = () => {
    switch (activeSection) {
      case "family":
        return (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="text-success fw-bold mb-0">
                👨‍👩‍👧 Family Members
              </h5>
              <button
                className="btn btn-success btn-sm rounded-pill"
                onClick={() => setShowFamilyForm(!showFamilyForm)}
              >
                {showFamilyForm ? "Close" : "Add Family Member"}
              </button>
            </div>

            {showFamilyForm && (
              <div className="card p-3 mb-4 shadow-sm">
                <CreateFamilyMembers
                  onSuccess={() => {
                    setShowFamilyForm(false);
                    fetchFamilyMembers();
                  }}
                />
              </div>
            )}

            {selectedMember && (
              <div className="card p-3 mb-4 shadow-sm">
                <UpdateDeleteFamilyMember
                  userId={userId}
                  selectedMember={selectedMember}
                  onUpdateComplete={() => {
                    setSelectedMember(null);
                    fetchFamilyMembers();
                  }}
                  onDeleteComplete={() => {
                    setSelectedMember(null);
                    fetchFamilyMembers();
                  }}
                  onClose={handleCloseForm}
                />
              </div>
            )}

            {loadingFamily ? (
              <p>Loading family members...</p>
            ) : error ? (
              <p className="text-danger">{error}</p>
            ) : familyMembers && familyMembers.length > 0 ? (
              <div className="row">
                {familyMembers.map((member, index) => (
                  <div key={index} className="col-md-12 mb-3">
                    <div className="card shadow-sm border-0 p-3">
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                          <img
                            src={
                              member.photoUrl ||
                              "https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
                            }
                            alt="Family Member"
                            className="rounded-circle me-3"
                            style={{
                              width: "60px",
                              height: "60px",
                              objectFit: "cover",
                            }}
                          />
                          <div>
                            <h6 className="fw-bold text-success mb-1">
                              {member.firstName} {member.lastName}
                            </h6>
                            <p className="mb-1 text-muted">
                              <strong>Age:</strong> {member.age || "N/A"}
                            </p>
                            <p className="mb-1 text-muted">
                              <strong>Relation:</strong>{" "}
                              {member.relationMaster ||
                                relationMap[member.relationId] ||
                                "N/A"}
                            </p>
                            <p className="mb-0 text-muted">
                              <strong>Gender:</strong> {member.gender || "N/A"}
                            </p>
                          </div>
                        </div>

                        <div>
                          <button
                            className="btn btn-outline-primary btn-sm me-2"
                            onClick={() => handleEditClick(member)}
                          >
                            Update
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => {
                              if (window.confirm("Delete this member?")) {
                                fetch(
                                  `https://www.online-tech.in/api/Customer/FamilyMemberDelete/${member.id}`,
                                  { method: "GET" }
                                )
                                  .then((res) => {
                                    if (res.ok) {
                                      alert("🗑️ Member deleted successfully!");
                                      fetchFamilyMembers();
                                    } else {
                                      alert("❌ Failed to delete member.");
                                    }
                                  })
                                  .catch((err) =>
                                    console.error("Delete Error:", err)
                                  );
                              }
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">No family members found.</p>
            )}
          </div>
        );

      default:
        return (
          <div>
            <h5 className="text-success fw-bold mb-3">Profile Details</h5>
            <div className="mb-3">
              <strong>User ID:</strong>
              <p className="text-muted mb-0">{userId || "N/A"}</p>
            </div>
            <div className="mb-3">
              <strong>Email:</strong>
              <p className="text-muted mb-0">{user?.email || "N/A"}</p>
            </div>
            <div className="mb-3">
              <strong>Phone:</strong>
              <p className="text-muted mb-0">{user?.phone || "N/A"}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="container mt-5 pt-5 mb-5">
      <h2 className="text-center text-success fw-bold mb-4">👤 My Profile</h2>
      {user ? (
        <div className="row justify-content-center">
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm text-center p-4 border-0 mb-3">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="User Avatar"
                className="rounded-circle mx-auto mb-3"
                style={{ width: "120px", height: "120px", objectFit: "cover" }}
              />
              <h5 className="fw-bold text-success mb-1">
                {user?.identifier || user?.email || user?.phone || "User"}
              </h5>
              <p className="text-muted mb-3">Welcome Back!</p>
              <button
                className="btn btn-outline-danger rounded-pill px-4 fw-semibold"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>

            <div className="card shadow-sm p-3 border-0">
              <h6 className="fw-bold text-success mb-3">Account Options</h6>
              <div className="list-group">
                {[
                  { id: "wallet", icon: <FaWallet />, text: "My Wallet" },
                  { id: "orders", icon: <FaShoppingBag />, text: "My Orders" },
                  { id: "address", icon: <FaMapMarkerAlt />, text: "My Address" },
                  { id: "family", icon: <FaUsers />, text: "Family Members" },
                  {
                    id: "help",
                    icon: <FaQuestionCircle />,
                    text: "Help & Support",
                  },
                  {
                    id: "legal",
                    icon: <FaFileContract />,
                    text: "Legal Information",
                  },
                  { id: "about", icon: <FaInfoCircle />, text: "About Us" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`list-group-item list-group-item-action d-flex align-items-center border-0 ${
                      activeSection === item.id ? "bg-light" : ""
                    }`}
                  >
                    <span className="text-success me-3">{item.icon}</span>
                    {item.text}
                  </button>
                ))}

                <button
                  onClick={handleLogout}
                  className="list-group-item list-group-item-action d-flex align-items-center text-danger border-0"
                >
                  <FaSignOutAlt className="me-3" /> Logout
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card shadow-sm p-4 border-0">{renderSection()}</div>
          </div>
        </div>
      ) : (
        <p className="text-center text-muted">No user logged in.</p>
      )}
    </div>
  );
}
