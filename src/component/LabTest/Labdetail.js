  import { useEffect, useState } from "react";
  import { useParams, Link } from "react-router-dom";
  import home1 from "../../../src/component/assets/images/home1.avif";

  export default function LabDetail() {
    const { id } = useParams();
    console.log("🧭 useParams ID:", id); 
    const [lab, setLab] = useState(null);
    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [testLoading, setTestLoading] = useState(false);
    const [error, setError] = useState(null);

    // 🔹 Fetch Lab Details
    useEffect(() => {
      const fetchLabDetails = async () => {
        try {
          console.log("📡 Fetching labs from:", `${process.env.REACT_APP_API_URL}Lab`);
          const response = await fetch(`${process.env.REACT_APP_API_URL}Lab`);
          if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

          const data = await response.json();
          console.log("✅ All Labs Data:", data);

          // 🧩 Check property name (id OR labId)
          const selectedLab =
            data.find((item) => item.id === parseInt(id)) ||
            data.find((item) => item.labId === parseInt(id));

          console.log("🎯 Selected Lab:", selectedLab);

          if (!selectedLab) {
            setError("No lab found with this ID.");
            return;
          }

          setLab(selectedLab);
          console.log("🚀 Fetching Tests for Lab ID:", selectedLab.id || selectedLab.labId);
          fetchLabTests(selectedLab.id || selectedLab.labId);
        } catch (err) {
          console.error("❌ Lab Fetch Error:", err);
          setError("Failed to fetch lab details.");
        } finally {
          setLoading(false);
        }
      };

      fetchLabDetails();
    }, [id]);

    // 🔹 Fetch Tests by Lab ID
    const fetchLabTests = async (labId) => {
      setTestLoading(true);
      try {
        const testApi = `${process.env.REACT_APP_API_URL}Lab/TestSearch`;
        console.log("📡 Fetching Tests from:", testApi);

        const response = await fetch(testApi, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: "",
            labId: labId,
            symptomId: 0,
          }),
        });

        if (!response.ok) throw new Error("Failed to fetch tests");

        const data = await response.json();
        console.log("✅ Tests Response:", data);
        setTests(data);
      } catch (err) {
        console.error("❌ Test Fetch Error:", err);
        setError("Failed to fetch lab tests.");
      } finally {
        setTestLoading(false);
      }
    };

    // 🔹 Loading & Error Handling
    if (loading)
      return <p className="text-center text-muted my-5">Loading lab details...</p>;
    if (error) return <p className="text-center text-danger my-5">{error}</p>;
    if (!lab) return <p className="text-center text-muted my-5">No data found</p>;

    // 🔹 Lab Image setup
    let imageUrl = home1;
    if (lab.lab_image && lab.lab_image.trim() !== "") {
      if (lab.lab_image.startsWith("http")) imageUrl = lab.lab_image;
      else {
        const cleanName = lab.lab_image.replace(/\s/g, "%20");
        imageUrl = `https://www.online-tech.in/LabImage/${cleanName}`;
      }
    }

    // 🔹 Popular Tests Filter
    const popularTests = tests.filter((test) => test.isPopular === true);
    console.log("popularTest",popularTests)

    return (
      <div className="container py-5">
        {/* 🔹 LAB HEADER SECTION */}
        <div className="text-start">
          <div className="d-flex align-items-center shadow-sm p-2 rounded-3">
            <img
              src={imageUrl}
              alt={lab.lab_name}
              className="img-fluid rounded-3 mb-3 shadow-sm"
              style={{ maxHeight: "100px", objectFit: "contain" }}
            />
            <h2 className="fw-bold text-danger mb-0 ms-3">{lab.lab_name}</h2>
          </div>
          <p className="text-secondary" style={{ fontSize: "1rem" }}>
            Get reports in{" "}
            <span className="text-primary fw-semibold">12 to 48 hours</span>
          </p>
        </div>

        <div>
          <p className="fw-bold mt-3 text-start" style={{ lineHeight: "1.7" }}>
            {lab.description ||
              "No detailed information available for this lab. Please check again later."}
          </p>
          <hr className="my-4" />
        </div>

        {/* 🔹 POPULAR TEST SECTION */}
        <h4 className="fw-bold text-danger mb-4">Popular Test</h4>

        {testLoading ? (
          <p className="text-center text-muted">Loading tests...</p>
        ) : popularTests.length === 0 ? (
          <p className="text-center text-muted">No popular tests found</p>
        ) : (
          <div className="d-flex flex-wrap justify-content-evenly">
            {popularTests.map((test) => {
              let popularImgURL = home1;
              if (test.testImage && test.testImage.trim() !== "") {
                if (test.testImage.startsWith("http")) {
                  popularImgURL = test.testImage;
                } else {
                  const popTestImage = test.testImage.replace(/\s/g, "%20");
                  popularImgURL = `https://www.online-tech.in/TestMasterImage/${popTestImage}`;
                }
              }

              return (
                <div
                  key={test.testID}
                  className="card border-0 shadow-sm p-3 m-2"
                  style={{
                    flex: "1 1 calc(25% - 1rem)",
                    minWidth: "250px",
                    borderRadius: "15px",
                    backgroundColor: "#fff",
                  }}
                >
                  <div className="card-body text-center">
                    <img
                      src={popularImgURL}
                      alt="test"
                      className="img-fluid mb-3"
                      style={{ width: "60px", height: "60px", objectFit: "contain" }}
                    />
                    <h6 className="fw-bold text-primary">{test.testName}</h6>
                    <p className="text-muted small mb-2">
                      {test.description?.length > 80
                        ? test.description.slice(0, 80) + "..."
                        : test.description}
                    </p>
                    <p>Fasting: {test.isfasting ? "true" : "false"}</p>
                    <p className="mb-1 fw-semibold">
                      ₹{test.testPrice}{" "}
                      <span className="text-success fw-normal small">| 70% OFF</span>
                    </p>
                    <p className="text-secondary small mb-2">Reports in 24 hours</p>
                    <button className="btn btn-outline-primary btn-sm px-4">
                      Add +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 🔹 ALL TEST SECTION */}
        <h4 className="fw-bold text-danger mb-4 mt-5">Available Tests</h4>

        {testLoading ? (
          <p className="text-center text-muted">Loading tests...</p>
        ) : tests.length === 0 ? (
          <p className="text-center text-muted">No tests found for this lab.</p>
        ) : (
          <div className="d-flex flex-wrap justify-content-evenly">
            {tests.map((test) => {
              let testImageUrl = home1;
              if (test.testImage && test.testImage.trim() !== "") {
                if (test.testImage.startsWith("http")) {
                  testImageUrl = test.testImage;
                } else {
                  const cleanTestImage = test.testImage.replace(/\s/g, "%20");
                  testImageUrl = `https://www.online-tech.in/TestMasterImage/${cleanTestImage}`;
                }
              }

              return (
                <div
                  key={test.testID}
                  className="card border-0 shadow-sm p-3 m-2"
                  style={{
                    flex: "1 1 calc(25% - 1rem)",
                    minWidth: "250px",
                    borderRadius: "15px",
                    backgroundColor: "#fff",
                  }}
                >
                  <div className="card-body text-center">
                    <img
                      src={testImageUrl}
                      alt="test"
                      className="img-fluid mb-3"
                      style={{ width: "60px", height: "60px", objectFit: "contain" }}
                    />
                    <h6 className="fw-bold text-primary">{test.testName}</h6>
                    <p className="text-muted small mb-2">
                      {test.description?.length > 80
                        ? test.description.slice(0, 80) + "..."
                        : test.description}
                    </p>
                    <p>Fasting: {test.isfasting ? "true" : "false"}</p>
                    <p className="mb-1 fw-semibold">
                      ₹{test.testPrice}{" "}
                      <span className="text-success fw-normal small">| 70% OFF</span>
                    </p>
                    <p className="text-secondary small mb-2">Reports in 24 hours</p>
                    <button className="btn btn-outline-primary btn-sm px-4">
                      Add +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 🔹 BACK BUTTON */}
        <div className="text-center mt-5">
          <Link to="/" className="btn btn-outline-secondary px-4">
            ← Back to Labs
          </Link>
        </div>
      </div>
    );
  }
