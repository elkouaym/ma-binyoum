import { readFileSync } from 'node:fs';

function mesure({ jour, index_m3 }) {
  const instant = Date.parse(jour + 'T00:00:00Z');
  if (typeof jour !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(jour) ||
      !Number.isFinite(instant) || new Date(instant).toISOString().slice(0, 10) !== jour) {
    throw new Error('Date invalide : ' + jour);
  }
  if (typeof index_m3 !== 'string' || !/^\d{1,10}(?:[.,]\d{1,3})?$/.test(index_m3)) {
    throw new Error('Index attendu en m³, avec zéro à trois décimales : ' + jour);
  }
  const [entier, fraction = ''] = index_m3.split(/[.,]/);
  const litres = Number(entier) * 1000 + Number(fraction.padEnd(3, '0'));
  return { jour, instant, litres };
}

function rapport(releves) {
  if (!Array.isArray(releves) || releves.length < 2) throw new Error('Deux relevés minimum.');
  const valeurs = releves.map(mesure).sort((a, b) => a.instant - b.instant);
  const lignes = [];
  for (let i = 1; i < valeurs.length; i++) {
    const avant = valeurs[i - 1];
    const apres = valeurs[i];
    const jours = (apres.instant - avant.instant) / 86400000;
    const volume = apres.litres - avant.litres;
    if (!jours) throw new Error('Date en double : ' + apres.jour);
    if (volume < 0) throw new Error('Index en baisse : ' + apres.jour);
    lignes.push([avant.jour, apres.jour, jours + ' j', volume + ' L', (volume / jours).toFixed(1) + ' L/j'].join(' | '));
  }
  return lignes.join('\n');
}

try {
  if (process.argv.length !== 3) throw new Error('Usage : node consommation.mjs releves.json');
  console.log(rapport(JSON.parse(readFileSync(process.argv[2], 'utf8'))));
} catch (erreur) {
  console.error('Relevés illisibles : ' + erreur.message);
  process.exitCode = 1;
}
