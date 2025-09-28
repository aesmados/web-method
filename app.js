// app.js
const express = require("express");
const app = express();

// Helper to compute GCD
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

// Helper to compute LCM
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

// GET endpoint
app.get("/md_smith2_mail_srv_com", (req, res) => {
  let x = req.query.x;
  let y = req.query.y;

  // Ensure inputs are natural numbers
  if (
    !/^\d+$/.test(x) ||
    !/^\d+$/.test(y) ||
    parseInt(x) <= 0 ||
    parseInt(y) <= 0
  ) {
    res.type("text/plain").send("NaN");
    return;
  }

  x = parseInt(x, 10);
  y = parseInt(y, 10);

  const result = lcm(x, y);
  res.type("text/plain").send(result.toString());
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
