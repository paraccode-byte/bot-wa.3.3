import fs from "fs";
import '../../dataPath.js'

global.nospam = async ({ remoteJid, sock, text, msg, fullCommand, args, grupIndex, isGroup }) => {
    const cek = await global.cekadmin(remoteJid, sock, msg);
    if (!cek) return;
    if (!remoteJid.endsWith('@g.us')) return;
    const command = text.replace('.nospam', '').trim();
    try {
        if (!command && command !== 'on' && command !== 'off') return await sock.sendMessage(remoteJid, { text: 'Format salah! contoh:\n.nospam on\n.nospam off' });
        const rawdata = JSON.parse(fs.readFileSync(global.conditionBan, "utf-8"));
        if (command === 'on') {
            rawdata.nospam = true
            fs.writeFileSync(global.conditionBan, JSON.stringify(rawdata));
            return await sock.sendMessage(remoteJid, { text: "Pengaturan no spam telah di ubah menjadi on ✅" })
        }
        else if (command === 'off') {
            rawdata.nospam = false
            fs.writeFileSync(global.conditionBan, JSON.stringify(rawdata));
            return await sock.sendMessage(remoteJid, { text: "Pengaturan no spam telah di ubah menjadi off ✅" })
        }
    } catch (err) {
        console.error(err)
        return await sock.sendMessage(remoteJid, { text: "Terjadi kesalahan server" })
    }
}
