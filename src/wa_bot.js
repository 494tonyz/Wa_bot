
import makeWASocket, {
    useMultiFileAuthState,
    DisconnectReason
} from "@whiskeysockets/baileys";

import qrcode from "qrcode-terminal";

async function startBot() {

    const { state, saveCreds } =
        await useMultiFileAuthState("./session");

    const sock = makeWASocket({
        auth: state
    });

    // QR Code
    sock.ev.on("connection.update", (update) => {

        const { connection, qr, lastDisconnect } = update;

        if (qr) {
            console.log("\nSCAN QR CODE WITH WHATSAPP:\n");
            qrcode.generate(qr, { small: true });
        }

        if (connection === "open") {
            console.log("WhatsApp Connected!");
        }

        if (connection === "close") {
            const loggedOut =
                lastDisconnect?.error?.output?.statusCode ===
                DisconnectReason.loggedOut;

            console.log("Connection closed.");

            if (!loggedOut) {
                startBot();
            } else {
                console.log("Please login again.");
            }
        }
    });

    // Save login session
    sock.ev.on("creds.update", saveCreds);

    // Receive messages
    sock.ev.on("messages.upsert", async ({ messages, type }) => {

        if (type !== "notify") return;

        for (const msg of messages) {

            if (!msg.message || msg.key.fromMe) continue;

            const sender = msg.key.remoteJid;

            if (!sender || sender === "status@broadcast") continue;

            const message =
                msg.message.conversation ||
                msg.message.extendedTextMessage?.text ||
                "";

            console.log("Sender:", sender);
            console.log("Message:", message);

            let reply = "Perintah tidak dikenal. Ketik MENU.";

            if (message.toLowerCase() === "halo") {
                reply = "Halo! WhatsApp Bot aktif.";
            }

            if (message.toLowerCase() === "menu") {
                reply = `
===== WA BOT MENU =====

1. Informasi
2. Bantuan

Ketik pilihan Anda.
                `.trim();
            }

            if (message === "1") {
                reply = "Ini informasi dari WhatsApp Bot.";
            }

            if (message === "2") {
                reply = "Silakan hubungi admin.";
            }

            await sock.sendMessage(sender, {
                text: reply
            });
        }
    });
}

startBot();
