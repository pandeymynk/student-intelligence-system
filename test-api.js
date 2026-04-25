const http = require("http");

// Test login endpoint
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
  };

  const req = http.request(options, (res) => {
    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      console.log("Status Code:", res.statusCode);
      console.log("Response:", data);
      try {
        const parsed = JSON.parse(data);
        if (parsed.data && parsed.data.token) {
          console.log("\n✅ Login successful!");
          console.log("Token:", parsed.data.token.substring(0, 20) + "...");
          console.log("User:", parsed.data.user);
        }
      } catch (e) {
        console.log("Failed to parse response");
      }
    });
  });

  req.on("error", (e) => {
    console.error(`Problem with request: ${e.message}`);
  });

  req.write(postData);
  req.end();
}

console.log("Testing API on http://localhost:5002\n");
console.log("Testing POST /auth/login...");
testLoginAPI();
