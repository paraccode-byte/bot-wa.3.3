import fs from "fs";
import '../../dataPath.js'

global.ceklink = async ({ remoteJid, grupIndex, text, msg, sock, sender }) => {
    if (!remoteJid.endsWith('@g.us') || msg.key.fromMe) return;
    const groupMetadata = await sock.groupMetadata(remoteJid);
    const participant = groupMetadata.participants.find(p => p.phoneNumber === sender);
    const isAdmin = participant?.admin === 'admin' || participant?.admin === 'superadmin';
    if (isAdmin) return;
    const condition = JSON.parse(fs.readFileSync(global.conditionBan, 'utf-8'));
    if (!condition?.nolink) return;
    const limit_nolink = JSON.parse(fs.readFileSync(global.limitValoation, "utf-8"));
    try {
        if (text.includes('https://')) {
            if (!limit_nolink?.nolink?.[sender]) {
                limit_nolink.nolink[sender] = 1;
            }
            if (limit_nolink.nolink[sender] < 3) {
                await sock.sendMessage(remoteJid, { delete: msg.key });
                await sock.sendMessage(remoteJid, {
                    text: `⚠️ Pesan dihapus karena mengandung link.\n\nPeringatan ke: ${limit_nolink.nolink[sender]} / 3\nJika sudah 3 kali, Anda akan dikeluarkan otomatis.`
                });
                limit_nolink.nolink[sender] += 1;
                fs.writeFileSync(global.limitValoation, JSON.stringify(limit_nolink));
            } else if (limit_nolink.nolink[sender] >= 3) {
                await sock.sendMessage(remoteJid, { delete: msg.key });
                await sock.sendMessage(remoteJid, {
                    text: `❌ Anggota @${sender.split('@')[0]} dikeluarkan karena telah melanggar batas (3/3).`,
                    mentions: [sender]
                });
                await sock.groupParticipantsUpdate(remoteJid, [sender], "remove");
                limit_nolink.nolink[sender] = 0
                fs.writeFileSync(global.limitValoation, JSON.stringify(limit_nolink));
            }
        }
    } catch (err) {
        console.error(err);
    }
}
const toxic_word = [
    "anjing",
    "babi",
    "asu",
    "bangsat",
    "tolol",
    "goblok",
    "memek",
    "peler",
    "ngentot",
    "ajg",
    "mmk",
    "gblk",
    "kontol",
    "kntl",
    "kontl",
    "kntol",
    "anj",
    "ngtot",
    "ngentt",
    "pelr",
    "pler",
    "memk",
    "mmek",
    "bego",
    "goblk",
    "gblok",
    "silit"
];

global.cektoxic = async ({ remoteJid, grupIndex, text, msg, sock, sender }) => {
    if (!remoteJid.endsWith('@g.us') || !toxic_word.some(w => text.toLowerCase().includes(w)) || msg.key.fromMe) return;
    const groupMetadata = await sock.groupMetadata(remoteJid);
    const participant = groupMetadata.participants.find(p => p.phoneNumber === sender);
    const isAdmin = participant?.admin === 'admin' || participant?.admin === 'superadmin';
    if (isAdmin) return;
    const condition = JSON.parse(fs.readFileSync(global.conditionBan, 'utf-8'));
    if (!condition.notoxic) return;
    const limit_notoxic = JSON.parse(fs.readFileSync(global.limitValoation, "utf-8"));
    try {
        if (!limit_notoxic?.notoxic?.[sender]) {
            limit_notoxic.notoxic[sender] = 1;
        }
        if (limit_notoxic.notoxic[sender] < 3) {
            await sock.sendMessage(remoteJid, { delete: msg.key });
            await sock.sendMessage(remoteJid, {
                text: `⚠️ Pesan dihapus karena mengandung kata toxic.\n\nPeringatan ke: ${limit_notoxic.notoxic[sender]} / 3\nJika sudah 3 kali, Anda akan dikeluarkan otomatis.`
            });
            limit_notoxic.notoxic[sender] += 1;
            fs.writeFileSync(global.limitValoation, JSON.stringify(limit_notoxic));
        } else if (limit_notoxic.notoxic[sender] >= 3) {
            await sock.sendMessage(remoteJid, { delete: msg.key });
            await sock.sendMessage(remoteJid, {
                text: `❌ Anggota @${sender.split('@')[0]} dikeluarkan karena telah melanggar batas kata toxic (3/3).`,
                mentions: [sender]
            });
            await sock.groupParticipantsUpdate(remoteJid, [sender], "remove");
            limit_notoxic.notoxic[sender] = 0
            fs.writeFileSync(global.limitValoation, JSON.stringify(limit_notoxic));
        }
    } catch (err) {
        console.error(err);
    }
}

const messageHistory = {};

global.cekspam = async ({ remoteJid, grupIndex, msg, sock, sender }) => {
    if (!remoteJid.endsWith('@g.us') || msg.key.fromMe) return;
    const groupMetadata = await sock.groupMetadata(remoteJid);
    const participant = groupMetadata.participants.find(p => p.phoneNumber === sender);
    const isAdmin = participant?.admin === 'admin' || participant?.admin === 'superadmin';
    if (isAdmin) return;
    const now = Date.now();
    try {
        if (!messageHistory[sender]) messageHistory[sender] = [];
        messageHistory[sender].push(now);
        messageHistory[sender] = messageHistory[sender].filter(timestamp => now - timestamp < 10000);
        if (messageHistory[sender].length < 4) return;
        console.log('terdeteksi spam')
        const condition = JSON.parse(fs.readFileSync(global.conditionBan, 'utf-8'));
        if (!condition.nospam) return;
        const limit_nospam = JSON.parse(fs.readFileSync(global.limitValoation, "utf-8"));
        if (!limit_nospam?.nospam?.[sender]) {
            limit_nospam.nospam[sender] = 1;
        }
        if (limit_nospam.nospam[sender] < 3) {
            await sock.sendMessage(remoteJid, { delete: msg.key });
            await sock.sendMessage(remoteJid, {
                text: `⚠️ Pesan dihapus karena spam.\n\nPeringatan ke: ${limit_nospam.nospam[sender]} / 3\nJika sudah 3 kali, Anda akan dikeluarkan otomatis.`
            });
            limit_nospam.nospam[sender] += 1;
            fs.writeFileSync(global.limitValoation, JSON.stringify(limit_nospam));
        } else if (limit_nospam.nospam[sender] >= 3) {
            await sock.sendMessage(remoteJid, { delete: msg.key });
            await sock.sendMessage(remoteJid, {
                text: `❌ Anggota @${sender.split('@')[0]} dikeluarkan karena telah melanggar batas spam (3/3).`,
                mentions: [sender]
            });
            await sock.groupParticipantsUpdate(remoteJid, [sender], "remove");
            limit_nospam.nospam[sender] = 0
            fs.writeFileSync(global.limitValoation, JSON.stringify(limit_nospam));
        }
        messageHistory[sender] = [];
    } catch (err) {
        console.error(err);
    }
}