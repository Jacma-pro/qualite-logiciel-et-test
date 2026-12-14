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