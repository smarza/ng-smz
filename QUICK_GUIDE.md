# Quick Guide

## Things to install

- [ ] Import the Dock Module to the AppComponent and apply the template: `<smz-ui-dock></smz-ui-dock>`
- [ ] Include the following assets in the `angular.json` file:
```json
{
  "glob": "**/*",
  "input": "node_modules/ngx-smz-ui/resources",
  "output": "/"
}
```
- [ ] In order to use the moment library with the correct locale, import the locale in the `app.config.ts` file:
```typescript
import 'moment/locale/pt-br';
moment.locale('pt-br');
```