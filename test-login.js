const http = require("http");

function testLoginAPI() {
  const postData = JSON.stringify({
    email: "test@example.com",
    password: "password123",
  });

  const options = {
    hostname: "localhost",
    port: 5002,
    path: "/auth/login",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(postData),
    },
    timeout: 5000,
  };

  const req = http.request(options, (res) => {
    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      console.log("✅ Connected to backend on port 5002");
      console.log("Status Code:", res.statusCode);
      console.log("Response Body (first 500 chars):", data.substring(0, 500));

      try {
        const parsed = JSON.parse(data);
        if (parsed.success && parsed.data && parsed.data.token) {
          console.log(
            "\n✅ AUTH WORKS! Token:",
            parsed.data.token.substring(0, 30) + "...",
          );
          console.log("User:", JSON.stringify(parsed.data.user, null, 2));
        } else {
          console.log("\nResponse received:", JSON.stringify(parsed, null, 2));
        }
      } catch (e) {
        console.log("Failed to parse JSON");
      }
      process.exit(0);
    });
  });

  req.on("error", (e) => {
    console.error("❌ Error:", e.message);
    process.exit(1);
  });

  req.on("timeout", () => {
    console.error("❌ Timeout - backend not responding");
    req.destroy();
    process.exit(1);
  });

  console.log("Testing: POST http://localhost:5002/auth/login\n");
  req.write(postData);
  req.end();
}

testLoginAPI();
