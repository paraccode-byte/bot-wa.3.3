global.iqc = async ({ msg, text, remoteJid, sock }) => {
    try {
        const teks = text.replace('.iqc', '').trim();
        if (!teks) {
            return await sock.sendMessage(remoteJid, {
                text: 'Isi teks! Contoh: .iqc hanya manusia biasa'
            }, { quoted: msg });
        }
        await sock.sendMessage(remoteJid, {
            text: "in process.........."
        }, { quoted: msg });
        let d = new Date();
        let t = new Date().toLocaleTimeString('id-ID', {
            timeZone: 'Asia/Jakarta',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
        await sock.sendMessage(remoteJid, {
            image: {
                url: `https://brat.siputzx.my.id/iphone-quoted?time=${encodeURIComponent(t)}&messageText=${encodeURIComponent(teks)}&carrierName=INDOSAT%20OORE...&batteryPercentage=${Math.floor(Math.random() * 100) + 1}&signalStrength=4&emojiStyle=apple`
            }
        }, { quoted: msg });

    } catch (err) {
        console.error("Error pada fitur iqc:", err);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan sistem saat memproses gambar.' }, { quoted: msg });
    }
}