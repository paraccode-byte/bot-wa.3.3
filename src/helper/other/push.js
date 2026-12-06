global.push = async ({ text, sock, remoteJid, msg }) => {
    if (!msg.key.fromMe) return;
    try {
        const pesan = text.replace('.push', '').trim();
        if (!pesan) {
            return await sock.sendMessage(remoteJid, {
                text: "Kirim pesan, contoh: .push save aku ya"
            }, { quoted: msg });
        };
        await sock.sendMessage(remoteJid, {
            text: "In process.........."
        }, { quoted: msg });
        const groups = await sock.groupFetchAllParticipating();
        const groupJids = Object.keys(groups);

        const allMembersGroup = groupJids.map(i => groups[i].participants.map(i => i.phoneNumber));
        const listId = [...new Set(allMembersGroup.flat(Infinity))];
        const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

        let count = 0;
        for (const id of listId) {
            if (count > 5) break
            await sock.sendMessage(id, {
                text: pesan
            });
            count += 1
            await delay(5000);
        };
        await sock.sendMessage(remoteJid, {
            text: `Berhasil mengirim pesan ke kontak dengan id :\n\n${listId.map(i => `• ${i}`).join("\n")}`
        }, { quoted: msg });
        console.log(result);
    } catch (err) {
        console.error('Gagal membaca info grub:', err.message);
        await sock.sendMessage(remoteJid, { text: 'Maaf, menu groub sedang tidak tersedia.' });
    }
}