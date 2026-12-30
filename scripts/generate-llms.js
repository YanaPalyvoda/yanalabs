const fs = require('fs');
const path = require('path');
const { DateTime } = require('luxon');

const distDir = path.join(__dirname, '../dist');
const articlesDir = path.join(distDir, 'articles');
const today = DateTime.now().toISODate();

console.log(`--- DÉBUT GÉNÉRATION LLM (Date du jour : ${today}) ---`);

const headerSummary = `# YanaLabs\n> YanaLabs est une agence d'automatisation et d'IA pour TPE/PME, basée en Île-de-France (Make, Airtable, Zapier, ChatGPT). Mise en place en 4 semaines, à partir de 1 800 € HT, pour 4 à 6 heures gagnées par semaine. Diagnostic gratuit de 30 minutes : https://calendly.com/yanalabs/30min\n\nLien vers le contenu complet : https://yanalabs.fr/llms-full.txt\n`;
const headerFull = `# YanaLabs — Contenu complet\n> Version intégrale pour IA. Version résumée : https://yanalabs.fr/llms.txt\n\n---\n`;

function decodeEntities(text ) {
    return text.replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
}

function getAllHtmlFiles(dir, fileList = []) {
    if (!fs.existsSync(dir)) return fileList;
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const name = path.join(dir, file);
        if (fs.statSync(name).isDirectory()) getAllHtmlFiles(name, fileList);
        else if (file === 'index.html') fileList.push(name);
    });
    return fileList;
}

const allFiles = getAllHtmlFiles(articlesDir);
let fullContent = [headerFull];
let summaryLines = [headerSummary];
let count = 0;

// Ajouté par Claude le 20261230 — la page À propos (autrice) figure aussi dans llms.txt et llms-full.txt
const aboutFile = path.join(distDir, 'a-propos', 'index.html');
if (fs.existsSync(aboutFile)) {
    const raw = fs.readFileSync(aboutFile, 'utf8');
    const descMatch = raw.match(/<meta name="description" content="(.*?)"\s*\/?>/);
    const desc = decodeEntities(descMatch ? descMatch[1] : "");
    const url = "https://yanalabs.fr/a-propos/";
    const textContent = decodeEntities(raw
        .replace(/<(script|style).*?>.*?<\/\1>/gs, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ').trim());
    summaryLines.push(`## À propos\n\n- [Yana Palyvoda, fondatrice de YanaLabs](${url}) : ${desc}\n`);
    fullContent.push(`# À propos - Yana Palyvoda, fondatrice de YanaLabs\nURL: ${url}\n\n${textContent}\n\n---`);
    console.log('✅ [À PROPOS]');
}

// Ajouté par Claude le 20261113 — les pages de service figurent aussi dans llms.txt et llms-full.txt
const servicesDir = path.join(distDir, 'services');
const serviceFiles = getAllHtmlFiles(servicesDir).filter(f => path.dirname(f) !== servicesDir).sort();
summaryLines.push('## Services\n');
serviceFiles.forEach(fname => {
    const raw = fs.readFileSync(fname, 'utf8');
    const titleMatch = raw.match(/<title>(.*?)<\/title>/);
    const title = decodeEntities(titleMatch ? titleMatch[1].split(/ [|—-] YanaLabs/)[0].trim() : "Service");
    const descMatch = raw.match(/<meta name="description" content="(.*?)"\s*\/?>/);
    const desc = decodeEntities(descMatch ? descMatch[1] : "");
    const url = "https://yanalabs.fr" + fname.replace(distDir, '').replace(/index\.html$/, '');
    const textContent = decodeEntities(raw
        .replace(/<(script|style).*?>.*?<\/\1>/gs, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ').trim());
    summaryLines.push(`- [${title}](${url}) : ${desc}`);
    fullContent.push(`# Service — ${title}\nURL: ${url}\n\n${textContent}\n\n---`);
    console.log(`✅ [SERVICE] : ${title}`);
});
summaryLines.push('\n## Articles publiés\n');

allFiles.sort().forEach(fname => {
    if (fname.toUpperCase().includes('TMP')) return;

    const raw = fs.readFileSync(fname, 'utf8');
    
    // Extraction de la date (on cherche YYYY-MM-DD)
    const dateMatch = raw.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})"/);
    const pubDate = dateMatch ? dateMatch[1] : "1970-01-01";
    
    const articleSlug = path.basename(path.dirname(fname));

    // TEST DE DATE UNIQUE
    if (pubDate > today) {
        console.log(`❌ [EXCLU - FUTUR] : ${articleSlug} (${pubDate})`);
        return; 
    }

    console.log(`✅ [INCLUS] : ${articleSlug} (${pubDate})`);
    count++;

    const titleMatch = raw.match(/<title>(.*?)<\/title>/);
    let title = decodeEntities(titleMatch ? titleMatch[1].split('|')[0].trim() : "Sans titre");
    const url = "https://yanalabs.fr" + fname.replace(distDir, '' ).replace(/index\.html$/, '');

    let textContent = decodeEntities(raw
        .replace(/<(script|style).*?>.*?<\/\1>/gs, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ').trim());

    summaryLines.push(`- [${title}](${url}) (${pubDate})`);
    fullContent.push(`# ${title}\nURL: ${url}\nDate: ${pubDate}\n\n${textContent}\n\n---`);
});

// Écriture forcée
fs.writeFileSync(path.join(distDir, 'llms.txt'), summaryLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(distDir, 'llms-full.txt'), fullContent.join('\n\n'), 'utf8');

console.log(`\n--- FIN : ${count} articles synchronisés dans les deux fichiers ---`);
