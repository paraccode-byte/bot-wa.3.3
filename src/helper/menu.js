import flow from '../database/menu.json' with { type: 'json' };
import fs from "fs";

global.menu = async ({ sock, remoteJid, }) => {
    try { 
        const data = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'));
        const infor = fs.readFileSync('./src/database/menu.txt', 'utf-8')
        try {
            sock.sendMessage(remoteJid, {
                image: {
                    url: data.image
                },
                caption: infor.replaceAll('{name}', data.name),
                footer: data.caption,
                optionText: '𝙈 𝙀 𝙉 𝙐', 
                optionTitle: '𝘼 𝙇 𝙇 - 𝙈 𝙀 𝙉 𝙐', 
                offerText: `ボット ${data.name} ボット`,
                offerCode: 'ACTIVE',
                nativeFlow: flow,
                interactiveAsTemplate: false,
            })
        } catch (error) {
            console.error(error);
        }
    } catch (err) {
        console.error(err);
    }
}