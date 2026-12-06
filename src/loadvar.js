import fs from 'fs';
import path from 'path';

export default async function loadvar() {
    const helperFolder = './src/helper';
    async function readAndImport(dirPath) {
        const files = fs.readdirSync(dirPath);
        for (const file of files) {
            const fullPath = path.join(dirPath, file);
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory()) {
                await readAndImport(fullPath);
            } else if (file.endsWith('.js')) {
                const relativePath = path.relative('./src', fullPath).replace(/\\/g, '/');
                await import(`./${relativePath}`);
            }
        }
    }

    try {
        await readAndImport(helperFolder);
    } catch (error) {
        console.error(`Gagal memuat plugins:`, error);
    }
}