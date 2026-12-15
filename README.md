# Aula 4.1 - Redux

## Configurar o Firebase
1. Em console.firebase.google.com, crie (ou abra) o projeto e registre um app da Web.
2. Cole o `firebaseConfig` em `src/services/firebaseConfig.js`.
3. Authentication > Método de login: ative **E-mail/senha**.
4. Crie o Firestore Database e publique estas regras:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
Se o projeto já tem regras, apenas acrescente o bloco `match /usuarios/{uid}`.

## Rodar
    npm install
    npx expo start

## Testar
Criar conta > abrir o link enviado por e-mail (veja o spam) > Entrar.

## Onde está cada slide
| Slide | Arquivo |
|---|---|
| 6 - Dependências | `package.json` |
| 7 - Slice | `src/store/usuarioSlice.js` |
| 8 - Store | `src/store/index.js` |
| 9 - Dispatch | `App.js` |
| 10 - Provider | `index.js` |
| 11 - Perfil | `src/pages/PagePerfil.js` |
