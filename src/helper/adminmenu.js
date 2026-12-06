import flow from '../database/menu.json' with { type: 'json' };
import fs from "fs";

global.adminmenu = async ({ sock, remoteJid, msg }) => {
    if (!msg.key.fromMe) return;
    try {
        const data = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'));
        const infor = fs.readFileSync('./src/database/adminMenu.txt', 'utf-8')
        try {
            sock.sendMessage(remoteJid, {
                image: {
                    url: data.image
                },
                caption: infor,
                footer: data.caption,
                optionText: 'ᴀᴅᴍɪɴ ᴍᴇɴᴜ',
                optionTitle: 'ᴀᴅᴍɪɴ-ᴍᴇɴᴜ',
                offerText: `ボット ${data.name} ボット`,
                offerCode: 'ACTIVE',
                nativeFlow: [{
                    "text": "𝙖𝙙𝙢𝙞𝙣 𝙢𝙚𝙣𝙪",
                    "sections": [
                        {
                            "title": "𝙪𝙨𝙖𝙜𝙚 𝙥𝙚𝙧𝙢𝙞𝙨𝙨𝙞𝙤𝙣",
                            "rows": [
                                {
                                    "title": ".priv",
                                    "id": ""
                                },
                                {
                                    "title": ".adminonly",
                                    "id": ""
                                }
                            ]
                        },
                        {
                            "title": "𝙚𝙙𝙩𝙞 𝙙𝙞𝙨𝙥𝙡𝙖𝙮",
                            "rows": [
                                {
                                    "title": ".cpp",
                                    "id": ""
                                },
                                {
                                    "title": ".cname",
                                    "id": ""
                                },
                                {
                                    "title": ".cown",
                                    "id": ""
                                },
                                {
                                    "title": ".ccaps",
                                    "id": ""
                                }
                            ]
                        },
                        {
                            "title": "𝙥𝙪𝙨𝙝 𝙢𝙚𝙨𝙨𝙖𝙜𝙚",
                            "rows": [
                                {
                                    "title": ".push",
                                    "id": ""
                                },
                                {
                                    "title": ".jpm",
                                    "id": ""
                                }
                            ]
                        }
                    ]
                }],
                interactiveAsTemplate: false,
            })
        } catch (error) {
            console.error(error);
        }
    } catch (err) {
        console.error(err);
    }
}