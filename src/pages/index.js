"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [modelImage, setModelImage] = useState("");

  useEffect(() => {
    fetch("/api/hello")
      .then((res) => res.json())
      .then((formattedData) => {
        setData(formattedData);
        const uniqueBrands = [
          ...new Set(formattedData.map((item) => item.Brand)),
        ];
        setBrands(uniqueBrands);
      })
      .catch((error) => console.error("Error fetching API:", error));
  }, []);

  const handleBrandChange = (e) => {
    const brand = e.target.value;
    setSelectedBrand(brand);
    setSelectedModel("");
    setModelImage("");

    if (brand) {
      const filtered = data.filter((item) => item.Brand === brand);
      setFilteredData(filtered);

      const modelList = [...new Set(filtered.map((item) => item.Model))];
      setModels(modelList);
    } else {
      setFilteredData([]);
      setModels([]);
    }
  };

  const handleModelChange = (e) => {
    const model = e.target.value;
    setSelectedModel(model);

    const selected = filteredData.find((item) => item.Model === model);
    if (selected && selected.Image) {
      setModelImage(selected.Image);
    } else {
      setModelImage("");
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f5f7fa",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    header: {
      textAlign: "center",
      fontSize: "32px",
      fontWeight: "700",
      color: "#1f2937",
      marginBottom: "30px",
    },
    dropdown: {
      display: "block",
      width: "100%",
      maxWidth: "320px",
      padding: "12px 20px",
      margin: "15px auto",
      fontSize: "16px",
      borderRadius: "10px",
      border: "1px solid #cbd5e1",
      backgroundColor: "#ffffff",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      appearance: "none",
      outline: "none",
      transition: "all 0.2s ease-in-out",
    },
    message: {
      textAlign: "center",
      fontSize: "18px",
      color: "#6b7280",
      marginTop: "20px",
    },
    thankMessage: {
      textAlign: "center",
      fontSize: "20px",
      fontWeight: "600",
      color: "#16a34a",
      marginTop: "30px",
    },
    image: {
      display: "block",
      margin: "30px auto",
      maxWidth: "300px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Select Brand & Model</h1>

      <select
        style={styles.dropdown}
        value={selectedBrand}
        onChange={handleBrandChange}
      >
        <option value=""> Select Brand </option>
        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </select>

      {selectedBrand && models.length > 0 && (
        <select
          style={styles.dropdown}
          value={selectedModel}
          onChange={handleModelChange}
        >
          <option value="">Select Model</option>
          {models.map((model) => (
            <option key={model} value={model}>
              {model}
            </option>
          ))}
        </select>
      )}

      {!selectedBrand && (
        <p style={styles.message}>Please select a brand to view models.</p>
      )}

      {selectedModel && (
        <>
          <p style={styles.thankMessage}>
            Available: <b>{selectedModel}</b>
          </p>
          {modelImage && (
            <img src={modelImage} alt={selectedModel} style={styles.image} />
          )}
        </>
      )}
    </div>
  );
}
