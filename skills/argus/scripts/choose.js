#!/usr/bin/env node
// Generated from src/scripts/choose.ts by `npm run build`. Edit the TypeScript, not this file.
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("node:fs"));
const http = __importStar(require("node:http"));
const path = __importStar(require("node:path"));
const node_crypto_1 = require("node:crypto");
const shot_1 = require("./shot");
const mime = {
    '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.css': 'text/css',
    '.js': 'text/javascript', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
    '.avif': 'image/avif', '.svg': 'image/svg+xml', '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm',
};
function localFile(root, name) {
    if (!name || name.includes('\\') || name.split('/').some((part) => part.startsWith('.')))
        return null;
    try {
        const file = fs.realpathSync(path.join(root, name));
        if (!file.startsWith(root + path.sep))
            return null;
        const stat = fs.statSync(file);
        return stat.isFile() && stat.size ? file : null;
    }
    catch {
        return null;
    }
}
function readDirections(root) {
    const json = localFile(root, 'directions.json');
    const index = localFile(root, 'index.html');
    const text = json ? fs.readFileSync(json, 'utf8') : index &&
        /\/\* argus:directions \*\/([\s\S]*?)\/\* \/argus:directions \*\//.exec(fs.readFileSync(index, 'utf8'))?.[1];
    if (!text)
        throw new Error('Write directions.json beside the finished roughs first.');
    const data = JSON.parse(text);
    const list = Array.isArray(data) ? data : data?.directions;
    if (!Array.isArray(list) || !list.length || list.length > 6)
        throw new Error('Expected 1–6 directions.');
    const files = new Set();
    const directions = list.map((entry, i) => {
        const name = entry?.image || entry?.file;
        if (typeof name !== 'string' || !name.trim() || !/\.(html?|png|jpe?g|webp|avif|gif|svg)$/i.test(name)) {
            throw new Error(`Direction ${i + 1} needs a relative HTML file or sketch image.`);
        }
        const file = localFile(root, name);
        if (!file)
            throw new Error(`Missing or empty rough: ${name}. Finish all directions before sharing the link.`);
        files.add(name);
        const previews = {};
        if (!entry.image) {
            for (const [view, width] of [['desktop', 1440], ['phone', 390]]) {
                const shot = `previews/${(0, shot_1.pageSlug)(file)}/shot-${width}.png`;
                const image = localFile(root, shot);
                if (image && fs.statSync(image).mtimeMs >= fs.statSync(file).mtimeMs) {
                    previews[view] = shot;
                    files.add(shot);
                }
            }
        }
        return { ...entry, previews };
    });
    return { files, directions, surface: data.surface };
}
function choose(folder) {
    const root = fs.realpathSync(folder);
    const { directions, surface, files } = readDirections(root);
    const template = fs.readFileSync(path.join(__dirname, '..', 'assets', 'compare.html'), 'utf8');
    const page = template.replace('<head>', '<head><meta name="argus-chooser" content="connected">');
    const prefix = `/${(0, node_crypto_1.randomUUID)()}/`;
    let origin = '';
    let done = false;
    const server = http.createServer((req, res) => {
        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('Referrer-Policy', 'no-referrer');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        const fail = (status) => res.writeHead(status).end();
        if (done || !req.url?.startsWith(prefix) || `http://${req.headers.host}` !== origin)
            return fail(404);
        let name;
        try {
            name = decodeURIComponent(req.url.split('?')[0].slice(prefix.length));
        }
        catch {
            return fail(400);
        }
        if (req.method === 'POST') {
            if (req.headers.origin !== origin)
                return fail(403);
            const pick = /^pick\/([A-F](?:\+[A-F])?)$/.exec(name)?.[1];
            if (!pick)
                return fail(400);
            const letters = pick.split('+');
            if (new Set(letters).size !== letters.length || letters.some((l) => l.charCodeAt(0) - 65 >= directions.length))
                return fail(400);
            done = true;
            console.log('Argus choice: ' + pick);
            res.writeHead(200, { 'Content-Type': 'text/plain', Connection: 'close' }).end(pick);
            server.close();
            return;
        }
        if (req.method !== 'GET')
            return fail(405);
        if (!name || name === 'index.html') {
            return res.writeHead(200, { 'Content-Type': mime['.html'], 'X-Frame-Options': 'DENY' }).end(page);
        }
        if (name === 'directions.json') {
            return res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ surface, directions }));
        }
        if (!files.has(name) && !name.startsWith('assets/'))
            return fail(404);
        const type = mime[path.extname(name).toLowerCase()];
        const file = type && localFile(root, name);
        if (!file)
            return fail(404);
        res.writeHead(200, { 'Content-Type': type });
        return fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
    });
    const timer = setTimeout(() => {
        done = true;
        console.log('No choice received in 15 minutes. Ask for a letter in chat.');
        process.exitCode = 2;
        server.close();
        server.closeAllConnections();
    }, 15 * 60_000);
    timer.unref();
    server.on('close', () => clearTimeout(timer));
    server.listen(0, '127.0.0.1', () => {
        const address = server.address();
        if (address && typeof address !== 'string') {
            origin = `http://127.0.0.1:${address.port}`;
            console.log('Choose a direction: ' + origin + prefix);
        }
    });
}
if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length > 1 || args[0]?.startsWith('-')) {
        console.log('Usage: node choose.js [roughs-folder]\nServe the chooser on loopback for up to 15 minutes and print one choice. Default: .argus/roughs.');
        if (args[0] !== '--help' && args[0] !== '-h')
            process.exitCode = 1;
    }
    else {
        try {
            choose(args[0] ?? '.argus/roughs');
        }
        catch (err) {
            console.error('Could not start the chooser: ' + (err instanceof Error ? err.message : String(err)));
            process.exitCode = 1;
        }
    }
}
