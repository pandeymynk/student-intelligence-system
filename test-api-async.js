const axios = require("axios");

async function testAPI() {
  try {
    console.log("Testing API on http://localhost:5002\n");
    console.log("Testing POST /auth/login...");

    const response = await axios.post("http://localhost:5002/auth/login", {
      email: "test@example.com",
      password: "password123",
    });

    console.log("✅ Login successful!");
    console.log("Status:", response.status);
    console.log("Response data:", JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error("❌ Error:", error.message);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response data:", error.response.data);
    }
  }
}

testAPI().then(() => process.exit(0));
