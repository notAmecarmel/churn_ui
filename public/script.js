document.getElementById("churnForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());

  // Convert numbers
  for (let key in data) {
    if (!isNaN(data[key])) {
      data[key] = Number(data[key]);
    }
  }

  try {
    const res = await fetch("/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    document.getElementById("result").innerText = 
      `Prediction for Customer ${result.CustomerID || "N/A"}: ${result.churn_prediction === 1 ? "Churn" : "Not Churn"}`;
  } catch (err) {
    document.getElementById("result").innerText = "Error fetching prediction.";
    console.error(err);
  }
});
