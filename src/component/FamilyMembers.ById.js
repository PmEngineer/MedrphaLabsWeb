import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";


export default function FamilyMembers({ user, activeSection }) {
  // 🧠 States
  const [familyMembers, setFamilyMembers] = useState([]);
  const [loadingFamily, setLoadingFamily] = useState(false);
  const [error, setError] = useState("");

  // ✅ Extract userId safely
  const userId = parseInt(
    user?.id || user?.userId || user?.UserId || user?.UserID || 0
  );

  // ✅ Fetch Family Members by userId
  // eslint-disable-next-line react-hooks/exhaustive-deps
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

  // ✅ Load when section is active
  useEffect(() => {
    if (activeSection === "family" && userId) {
      fetchFamilyMembers();
    }
  }, [activeSection, fetchFamilyMembers, userId]);

  // ✅ Relation mapping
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

  // ✅ Render Section
  const renderSection = () => {
    switch (activeSection) {
      case "family":
        return (
          <div>
            <h5 className="text-success fw-bold mb-3">👨‍👩‍👧 Family Members</h5>

            {loadingFamily ? (
              <p>Loading family members...</p>
            ) : error ? (
              <p className="text-danger">{error}</p>
            ) : familyMembers && familyMembers.length > 0 ? (
              <div className="row">
                {familyMembers.map((member, index) => (
                  <div key={index} className="col-md-12 mb-3">
                    <div className="card shadow-sm border-0 p-3">
                      <div className="d-flex align-items-center">
                        <img
                          src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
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

  // ✅ Return component UI
  return <>{renderSection()}</>;
}
