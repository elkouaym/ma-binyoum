# Ma Binyoum

Comparer la consommation d’eau d’un foyer quand les relevés du compteur sont irréguliers. Le programme affiche le volume total et la moyenne par jour de chaque période.

## Essai

Installez Node.js 18 ou ultérieur. Décompressez le projet et lancez cette commande depuis son dossier. Aucun paquet supplémentaire à installer.

```sh
node consommation.mjs releves.json
```

Les relevés fictifs donnent 600 litres en 2 jours (300 L/j), puis 1 000 litres en 5 jours (200 L/j). Le volume de la seconde période est supérieur, mais son rythme quotidien est plus faible.

## Vos relevés

Copiez releves.json et saisissez au moins deux relevés du même compteur. Pour chaque date AAAA-MM-JJ, indiquez l’index cumulé en mètres cubes entre guillemets, avec un point ou une virgule et jusqu’à trois décimales. Exemple : 120.600 m³ = 120 600 litres. Relevez le compteur à la même heure pour comparer des jours entiers. Le programme trie les dates, refuse les doublons et signale un index en baisse. En cas de remplacement du compteur, commencez un nouveau fichier. Une moyenne sur cinq jours ne donne pas le détail de chacun de ces cinq jours.

## Inspirations consultées le 28 novembre 2026

- [wmbusmeters](https://github.com/wmbusmeters/wmbusmeters) lit les compteurs compatibles par liaison filaire ou radio. La [version 3.0.0 du 17 juin 2026](https://github.com/wmbusmeters/wmbusmeters/releases/tag/3.0.0) ajoute la lecture depuis certains navigateurs. Licence GPL-3.0.
- [AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) photographie les compteurs avec une carte ESP32 et une caméra compatible. [Version 16.1.0 du 11 janvier 2026](https://github.com/jomjol/AI-on-the-edge-device/releases/tag/v16.1.0). Le projet publie sa propre licence à double usage.

Le calcul, le guide et les données de Ma Binyoum sont originaux. Les deux projets sont cités comme inspirations. Le programme utilise uniquement les fonctions fournies avec Node.js.
