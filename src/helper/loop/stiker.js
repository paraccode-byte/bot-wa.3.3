import sharp from 'sharp';
const owner = 'clien-source';
const repo = 'material';

const GITHUB_TOKEN = process.env.GITHUB_MATERIAL_TOKEN; 

async function getRandomFileFromGithub(path) {
    try {
        const headers = {
            'User-Agent': 'Bot-JPM-Application' 
        };
        if (GITHUB_TOKEN) {
            headers['Authorization'] = `token ${GITHUB_TOKEN}`;
        }

        const response = await fetch(
            `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
            { headers }
        );

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error(`[GitHub API Error Detail] Status: ${response.status} - Message: ${errorData.message || 'Unknown'}`);
            throw new Error(`Gagal mengambil folder dari GitHub (Status: ${response.status})`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
            throw new Error(`Respon GitHub bukan sebuah folder/directory valid.`);
        }

        const filesOnly = data.filter(item => item.type === 'file');
        if (filesOnly.length === 0) {
            throw new Error(`Tidak ada file di dalam folder: ${path}`);
        }

        const randomIndex = Math.floor(Math.random() * filesOnly.length);

        const bfr = await fetch(filesOnly[randomIndex].download_url);
        const array_buffer = await bfr.arrayBuffer();
        const buffer = Buffer.from(array_buffer);

        const stickerBuffer = await sharp(buffer)
            .resize(512, 512, {
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            })
            .webp()
            .toBuffer();

        return stickerBuffer;
    } catch (error) {
        console.error('GitHub API Error:', error.message);
        return null;
    }
}

async function stiker_handle(text) {
    const command = text.toLowerCase();
    const folderMap = {
        '.stikeranim': 'anime',
        '.stikerteks': 'teks',
        '.stikerjmk': 'jomok',
        '.stikerwowo': 'wowo',
        '.stikerrandom': 'random'
    };

    const folderName = folderMap[command];
    if (folderName) {
        return await getRandomFileFromGithub(folderName);
    }
    return null;
}

global.stiker = async ({ remoteJid, sock, text, msg }) => {
    try {
        const res = await stiker_handle(text);
        if (!res) {
            return await sock.sendMessage(remoteJid, { text: 'Maaf, stiker tidak ditemukan di server.' });
        }
        await sock.sendMessage(remoteJid, {
            sticker: res,
            mimetype: 'image/webp'
        }, { quoted: msg }
        )
    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Gagal memuat stiker.' });
    }
}