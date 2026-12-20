
const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === "/api/chat" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      const data = JSON.parse(body || "{}");

      res.writeHead(200, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify({
        reply: "Begrepen, Liege. Uw bericht is ontvangen: " + data.message
      }));
    });

    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("BERU server online.");
});

server.listen(process.env.PORT || 3000, () => {
  console.log("BERU is online.");
});
