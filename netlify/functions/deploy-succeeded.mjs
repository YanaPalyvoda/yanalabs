// IndexNow : après chaque publication en production, signale à Bing (et aux autres
// moteurs compatibles) les pages du sitemap datées des 7 derniers jours.
// Ajouté par Claude le 20261230. La clé n'est pas secrète : elle est publiée dans /<clé>.txt
const SITE = "https://yanalabs.fr";
const KEY = "0f47789c7e3bc63f40c44160f3659fc0";
const JOURS = 7;

export default {
  async deploySucceeded(event) {
    if (event.deploy.context !== "production") return;

    const reponse = await fetch(`${SITE}/sitemap.xml`);
    if (!reponse.ok) throw new Error(`Sitemap illisible : ${reponse.status}`);
    const xml = await reponse.text();

    const limite = new Date(Date.now() - JOURS * 86400000).toISOString().slice(0, 10);
    const urlList = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
      .filter(([, , date]) => date.trim() >= limite)
      .map(([, url]) => url.trim());
    if (!urlList.length) return console.log("IndexNow : aucune page récente.");

    const envoi = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: "yanalabs.fr", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
    });
    console.log(`IndexNow : ${urlList.length} pages envoyées, réponse ${envoi.status}`);
  },
};
