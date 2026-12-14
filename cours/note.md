# Qualité logiciel et test

## Quelques bonnes pratiques pour mon code 

- des noms de variables :
    - en anglais
    - raccourcis (str, nbr, etc.)
    - conventions de nommage de language

```js
const thisIsCamelCase = 'Chameau';
const this_is_snake_case = 'Cerf pan !';
const ThisIsPascalCase = 'Pascal';
```
```css
.this-is-kebab-case
.this__BEM
```

- des commentaires pertinents et nécessaires
- utilisation des tricks raisonné
- DRY (Don't Repeat Yourself)

### Linter

- Un linter est un outil qui analyse le code source pour détecter les erreurs de programmation, les bugs, les stylistiques et les constructions suspectes.

https://eslint.org/docs/latest/rules/

### Storybook


- un storybook est un outil open-source pour le développement d'interfaces utilisateur (UI) de manière isolée. Il permet aux développeurs de créer, tester et documenter des composants UI de manière indépendante, sans avoir besoin de l'application complète.

### Logger (débogeur)

Plus qu'un simple console.log().

- Winston logger : https://www.npmjs.com/package/winston

| Name | Default | Description |
| --- | --- | --- |
| level | 'info' | Log only if info.level is less than or equal to this level |
| levels | winston.config.npm.levels | Levels (and colors) representing log priorities |
| format | winston.format.json | Formatting for info messages (see: Formats) |
| transports | [] (No transports) | Set of logging targets for info messages |
| exitOnError | true | If false, handled exceptions will not cause process.exit |
| silent | false | If true, all logs are suppressed |

### Markdown is the new Txt

- Documentations, Readme, notes, cours en diapos, etc...

```md
# titre
## sous-titre
![alt text](image.jpg)
[lien](https://example.com)
1. premier point
2. deuxième point
**grass**
***italique***
~~barré~~
```

### Husky : un bon chien de garde

Avant de commit il sera là pour être sûr qu'il est acceptable. 

Il peut vérifier le code avec un linter, lancer des tests unitaires, etc.

Votre SAM du code, en un peu plus agressif !

### CI pour Continuous Integration

Gitlab vs Github

Différents pings pour différents actions :

- commit => build de l'application
- merge request => création d'une mise à jour
- commit sur une branche parent => check conflicts sur les enfants

CD pour Continuous Delivery

Métiers : DevOps

### Docker : la baleine bleue

Emuler vs Virtualiser vs Mimer

Régler le téléphone arabe des environnements de dev.

Il suffit :
- d'installer Docker
- un ficheir de configuration (Dockerfile)
- Démarrer notre container

### La QA : vous mais en mieux

Code review ? Pas eux mais jsute avant de leur donner du travail

- tester en conditions réelles
- Faire le point sur les avancées générales
- Mutualiser les solutions
- Conserver une homogénéité du code
- Actifs dans les releases
- Pas de surhommes non plus


## Faire des Tests

Tester ne dois pas être douter !

Un test c'est confronter le code à des situations réelles pour vérifier qu'il se comporte comme attendu.

### BDD vs TDD

- BDD : Behavior Driven Development
- TDD : Test Driven Development

la différence est que le TDD est une approche de développement logiciel qui se concentre sur l'écriture de tests avant d'écrire le code, tandis que le BDD est une approche qui se concentre sur la collaboration entre les développeurs, les testeurs et les parties prenantes pour définir le comportement attendu du logiciel.

