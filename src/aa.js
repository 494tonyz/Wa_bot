
const express = require("express");
const replyMessage = require("./bot");

const app = express();
app.use(express.json());

app.post("/message", (req, res) => {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
        return res.status(400).json({
            status: "error",
            message: "Message is required"
        });
    }

    const reply = replyMessage(message);

    res.json({
        status: "success",
        incoming: message,
        reply: reply
    });
});
app.use(express.json());

app.get("/", (req, res) => {
    res.send("WhatsApp Bot is Running!");
});

app.post("/message", (req, res) => {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
        return res.status(400).json({
            status: "error",
            message: "Message is required"
        });
    }

    const reply = replyMessage(message);

    res.json({
        status: "success",
        incoming: message,
        reply: reply
    });
});

app.listen(3000, () => {
    console.log("WA Bot running on port 3000");
});
