const http = require("http");

function makeRequest(hostname, port, path, method = "GET", body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname,
      port,
      path,
      method,
      headers: {
        "Content-Type": "application/json",
        Origin: "http://localhost:5174",
      },
      timeout: 3000,
    };

    if (body) {
      const data = JSON.stringify(body);
      options.headers["Content-Length"] = Buffer.byteLength(data);
    }

    const req = http.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => {
        data += chunk;
      });
      res.on("end", () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, data });
        }
      });
    });

    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy();
      reject(new Error("Request timeout"));
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log("🧪 Testing Backend on Port 5003 (with CORS fix)\n");

  try {
    console.log("Testing Auth/Login with Origin: http://localhost:5174...");
    const loginRes = await makeRequest(
      "localhost",
      5003,
      "/auth/login",
      "POST",
      {
        email: "test@example.com",
        password: "test123",
      },
    );
    console.log(`Status: ${loginRes.status}`);
    if (loginRes.status === 200 && loginRes.data.success) {
      console.log(`✅ Login works!`);
      console.log(
        `   User: ${loginRes.data.data.user.email} (${loginRes.data.data.user.role})`,
      );
    } else {
      console.log(
        `❌ Error: ${JSON.stringify(loginRes.data).substring(0, 100)}`,
      );
    }
  } catch (error) {
    console.error("❌ Request failed:", error.message);
    process.exit(1);
  }
}

runTests().then(() => process.exit(0));
