const express = require("express");
const app = express();

app.get("/numbers", (req, res) => {
  res.json({
    numbers: [
      { id: 1, phone: "+34644476121" },
      { id: 2, phone: "+34644815109" }
    ]
  });
});

const port = process.env.PORT || 10000;
app.listen(port, () => console.log("API running on port " + port));
