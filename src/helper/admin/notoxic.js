import fs from "fs";
import '../../dataPath.js'

global.notoxic = async ({ remoteJid, sock, text, msg, fullCommand, args, grupIndex, isGroup }) => {
    const cek = await global.cekadmin(remoteJid, sock, msg);
    if (!cek) return;
    if (!remoteJid.endsWith('@g.us')) return;
    const command = text.replace('.notoxic', '').trim();
    try {
        if (!command && command !== 'on' && command !== 'off') return await sock.sendMessage(remoteJid, { text: 'Format salah! contoh:\n.notoxic on\n.notoxic off' });
        const rawdata = JSON.parse(fs.readFileSync(global.conditionBan, "utf-8"));
        if (command === 'on') {
            rawdata.notoxic = true
            fs.writeFileSync(global.conditionBan, JSON.stringify(rawdata));
            return await sock.sendMessage(remoteJid, { text: "Pengaturan no toxic telah di ubah menjadi on ✅" })
        }
        else if (command === 'off') {
            rawdata.notoxic = false
            fs.writeFileSync(global.conditionBan, JSON.stringify(rawdata));
            return await sock.sendMessage(remoteJid, { text: "Pengaturan no toxic telah di ubah menjadi off ✅" })
        }
    } catch (err) {
        console.error(err)
        return await sock.sendMessage(remoteJid, { text: "Terjadi kesalahan server" })
    }
}
