
function replyMessage(message) {
    const text = message.toLowerCase().trim();

    if (text === "halo" || text === "hai") {
        return "Halo! Selamat datang di WhatsApp Bot.";
    }

    if (text === "menu") {
        return `
=== WHATSAPP BOT ===

1. Harga
2. Produk
3. Admin

Ketik pilihan Anda.
        `;
    }

    if (text === "1" || text === "harga") {
        return "Informasi harga silakan hubungi admin.";
    }

    if (text === "2" || text === "produk") {
        return "Daftar produk tersedia.";
    }

    if (text === "3" || text === "admin") {
        return "Silakan tunggu admin kami.";
    }

    return "Perintah tidak dikenal. Ketik MENU.";
}

module.exports = replyMessage;
