global.jpm = async ({ remoteJid, sock, text, msg }) => {
    if (!msg.key.fromMe) return;
    
    try {
        const pesan = text.replace('.jpm', '').trim();
        if (!pesan) {
            return await sock.sendMessage(remoteJid, {
                text: "Kirim pesan, contoh: .jpm save aku ya"
            }, { quoted: msg });
        }

        const groups = await sock.groupFetchAllParticipating();
        const groupJids = Object.keys(groups);

        await sock.sendMessage(remoteJid, {
            text: `Sedang memproses pengiriman ke ${groupJids.length} grup...`
        }, { quoted: msg });

        let listGroup = []; 

        const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

        for (const jid of groupJids) {
            const groupMetadata = groups[jid];
            listGroup.push(groupMetadata.subject);
            await sock.sendMessage(groupMetadata.id, {
                text: pesan
            });
            // console.log("groupMetadata.participants.map(i => i.phoneNumber): ", groupMetadata.participants.map(i => i.phoneNumber))
            console.log('---- MENGIRIM PESAN KE -----');
            console.log({
                NamaGrup: groupMetadata.subject,
                IdGrup: groupMetadata.id,
                JumlahAnggota: groupMetadata.participants.length
            });
            await delay(5000); 
        }

        await sock.sendMessage(remoteJid, {
            text: `Berhasil mengirim pesan ke group:\n\n${listGroup.map(i => `• ${i}`).join("\n")}`
        }, { quoted: msg });

    } catch (error) {
        console.error("Terjadi kesalahan pada fitur JPM:", error);
    }
};