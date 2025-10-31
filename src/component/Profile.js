/* eslint-disable no-unreachable */
import  { useState, useEffect } from "react";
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
  FaPlus,
} from "react-icons/fa";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const [activeSection, setActiveSection] = useState("profile");
  const [address, setAddress] = useState([]);
  const [loadingAddress, setLoadingAddress] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [familyMembers,setfamilyMembers] =useState([]);
  const [loadingFamily,setLoadingFamily] = useState(false)
  const [showFamilyForm, setShowFamilyForm] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  

 
  // ✅ Get dynamic userId from localStorage
  const userId = parseInt(
    user?.id || user?.userId || user?.UserId || user?.UserID || 0
  );

  const [formData, setFormData] = useState({
    AddressTitle: "",
    FaltHousNumber: "",
    Street: "",
    Locality: "",
    Pincode: "",
    AddressTypeID: 1,
  });

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("medarphaUser");
    window.location.href = "/SignIn";
  };

  // ✅ Fetch Address when address tab active
  useEffect(() => {
    if (activeSection === "address" && userId) {
      fetchAddress();
    }
    
  }, [activeSection, userId]);

  
  // ✅ Fetch Family Members when "family" tab active
  useEffect(() => {
    if (activeSection === "family" && userId) {
      fetchFamilyMembers();
    }
  }, [activeSection, userId]);


  // family  user by Id
   const fetchFamilyMembers =async()=>{
    try {
      setLoadingFamily(true);
      const response = await fetch(`${process.env.REACT_APP_API_URL}Customer/GetFamilyMemberByUserId/${userId}`);
      const data = await response.json();
      console.log("Family Members:",data);
      setfamilyMembers(data);
    } catch (error) {
      console.error("Error fetching family members:", error);
      setError("Failed to load family members");
    }finally{
      setLoadingFamily(false);
    }
  }
 
 

  // ✅ Fetch Address API
  const fetchAddress = async () => {
    try {
      setLoadingAddress(true);
      setError("");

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

      if (Array.isArray(data)) {
        setAddress(data);
      } else if (data && typeof data === "object") {
        setAddress([data]);
      } else {
        setAddress([]);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Unable to load address. Please try again later.");
    } finally {
      setLoadingAddress(false);
    }
  };

const handleAddAddress = async (e) => {
  e.preventDefault();

  if (!userId) {
    alert("User ID not found. Please log in again.");
    return;
  }

  // ✅ Prepare clean payload
  const payload = {
    userAddress: {
      addressTypeID: Number(formData.AddressTypeID),
      userId: Number(userId),
      addressTitle: formData.AddressTitle.trim(),
      faltHousNumber: formData.FaltHousNumber.trim(),
      street: formData.Street.trim(),
      locality: formData.Locality.trim(),
      pincode: formData.Pincode.trim().replace(/[^\d]/g, ""), // ✅ removes hidden characters
    },
  };

  console.log("📨 Sending Payload:", JSON.stringify(payload, null, 2));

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
    console.log("📦 Raw Response Text:", text);

    let result = {};
    try {
      result = JSON.parse(text);
    } catch {
      console.warn("⚠️ Could not parse JSON:", text);
    }

    console.log("✅ Parsed Response:", result);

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
      console.log("❌ Full Failure Response:", result);
      alert(
        `❌ Failed to add address.\n\n${
          result?.message ||
          result?.messages?.[0] ||
          (result?.errors ? JSON.stringify(result.errors) : "Unknown error")
        }`
      );
    }
  } catch (error) {
    console.error("Insert error:", error);
    alert("❌ Something went wrong. Please try again later.");
  }
};


  // ✅ Render Section
  const renderSection = () => {
    switch (activeSection) {
      case "address":
        return (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="text-success fw-bold mb-0">📍 My Address</h5>
              <button
                className="btn btn-success btn-sm rounded-pill"
                onClick={() => setShowForm(!showForm)}
              >
                <FaPlus className="me-1" />
                {showForm ? "Close" : "Add New Address"}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleAddAddress} className="card p-3 mb-3 shadow-sm">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.AddressTitle}
                      onChange={(e) =>
                        setFormData({ ...formData, AddressTitle: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Flat/House No</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.FaltHousNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, FaltHousNumber: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Street</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.Street}
                      onChange={(e) =>
                        setFormData({ ...formData, Street: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Locality</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.Locality}
                      onChange={(e) =>
                        setFormData({ ...formData, Locality: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Pincode</label>
                    <input
                      type="number"
                      className="form-control"
                      value={formData.Pincode}
                      onChange={(e) =>
                        setFormData({ ...formData, Pincode: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Address Type</label>
                    <select
                      className="form-select"
                      value={formData.AddressTypeID}
                      onChange={(e) =>
                        setFormData({ ...formData, AddressTypeID: e.target.value })
                      }
                    >
                      <option value="1">Home</option>
                      <option value="2">Office</option>
                    </select>
                  </div>
                </div>

                <div className="text-end">
                  <button type="submit" className="btn btn-success px-4 rounded-pill">
                    Save Address
                  </button>
                </div>
              </form>
            )}

            {loadingAddress ? (
              <p>Loading address...</p>
            ) : error ? (
              <p className="text-danger">{error}</p>
            ) : address.length > 0 ? (
              address.map((item, index) => (
                <div
                  key={index}
                  className="list-group-item border rounded mb-2 shadow-sm p-3"
                >
                  <h6 className="fw-bold text-success">
                    {item.AddressTitle || "Saved Address"}
                  </h6>
                  <p className="mb-1 text-muted">
                    {item.FaltHousNumber}, {item.Street}, {item.Locality}
                  </p>
                  <p className="mb-1 text-muted">
                    <strong>Pincode:</strong> {item.Pincode}
                  </p>
                  <p className="mb-0">
                    <strong>Type:</strong>{" "}
                    {item.AddressTypeID === 1 ? "Home" : "Office"}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-muted">No addresses found.</p>
            )}
          </div>
        );

  case "family":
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

  // ✅ Close form handler
  const handleCloseForm = () => {
    setSelectedMember(null);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="text-success fw-bold mb-0">👨‍👩‍👧 Family Members</h5>
        <button
          className="btn btn-success btn-sm rounded-pill"
          onClick={() => setShowFamilyForm(!showFamilyForm)}
        >
          {showFamilyForm ? "Close" : "Add Family Member"}
        </button>
      </div>

      {/* Add Form */}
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

      {/* Update Form */}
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
            onClose={handleCloseForm} // ✅ Added this prop
          />
        </div>
      )}

      {/* Members List */}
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
                      onClick={() => setSelectedMember(member)}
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
          {/* Left Section */}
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
                  { id: "help", icon: <FaQuestionCircle />, text: "Help & Support" },
                  { id: "legal", icon: <FaFileContract />, text: "Legal Information" },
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

          {/* Right Section */}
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
