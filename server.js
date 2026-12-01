const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const FIREBASE_DB_URL = "https://trix-clicker-default-rtdb.firebaseio.com";

app.get("/", (req, res) => {
  res.send("Trix Clicker Yemot webhook server is running");
});

app.all("/yemot", async (req, res) => {
  try {
    const params = { ...req.query, ...req.body };
    const phone = params.ApiPhone || params.phone || "unknown";
    const input = params.digits || params.press || params.val || "";

    const payload = {
      phone: String(phone),
      input: String(input),
      updatedAt: Date.now()
    };

    const response = await fetch(`${FIREBASE_DB_URL}/yemot/lastPress.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Firebase error: ${response.status}`);
    }

    res.set("Content-Type", "text/plain; charset=utf-8");
    res.send("id_list_message=t-התקבל בהצלחה&");
  } catch (err) {
    console.error("Webhook error:", err);
    res.set("Content-Type", "text/plain; charset=utf-8");
    res.send("id_list_message=t-אירעה שגיאה&");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
