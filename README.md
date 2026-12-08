# Politiques de confidentialité – applis quiz FDDev

Pages publiques (GitHub Pages), une par application Android :

| App | Adresse | Langues |
|---|---|---|
| Examen civique | https://omarfoudhdev.github.io/examen-civique-privacy/examen-civique/ | 10 |
| Inburgeringsexamen KNM | https://omarfoudhdev.github.io/examen-civique-privacy/knm/ | 11 (nl par défaut) |
| Examen CCSE Nacionalidad | https://omarfoudhdev.github.io/examen-civique-privacy/ccse/ | 11 (es par défaut) |
| Einbürgerungstest | https://omarfoudhdev.github.io/examen-civique-privacy/einbuergerungstest/ | 11 (de par défaut) |

`examen-civique/index.html` est le texte de référence. Les autres pages sont générées par `node tools/build.mjs` (seuls le nom de l'appli, l'examen et l'autorité de protection des données changent). Langue choisie selon le navigateur, ou `#xx` dans l'adresse.
