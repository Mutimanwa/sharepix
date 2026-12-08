# Scanner QR — autorisation caméra

## Constat avant correction

- Le scanner central (`src/components/QrScanner.js`) demande immédiatement la permission système dans `openScanner`, avant d’ouvrir l’interface de scan.
- Si la demande est refusée, l’appel Home affiche une alerte distincte alors que le composant possède déjà un écran de permission; l’appel depuis un album ignore le résultat. Le parcours diffère donc selon le point d’entrée.
- L’écran de refus propose toujours de redemander l’autorisation, y compris quand Android/iOS ne peut plus afficher la boîte système (`canAskAgain: false`). Il n’offre pas d’accès aux réglages ni de relecture après le retour des réglages.
- Le retour booléen d’`openScanner` empêche d’expliquer la suite au même endroit où le scan est ouvert.

## Corrections apportées

- Ouvrir le scanner d’abord; demander l’autorisation depuis son écran, au contexte de l’action de scan.
- Afficher l’état accordé/refusé, et selon `canAskAgain`, proposer soit de redemander, soit d’ouvrir les réglages système.
- Au retour de l’application, relire la permission pour afficher immédiatement la caméra si l’accès vient d’être activé.
- Garder un seul parcours cohérent pour les boutons de scan depuis Accueil et Album, sans Alert concurrente.
- Ne monter `CameraView` que si la permission est accordée; conserver l’écran de permission, le bouton de fermeture et le scan existant.

## Validation réalisée

- Tests unitaires ajoutés pour la permission inconnue, redemandable, définitivement refusée et accordée.
- `npm run verify` réussit : TypeScript, ESLint et 11 suites / 56 tests.
- Expo Camera SDK 57.0.6 fournit `getCameraPermissionsAsync`, utilisé au retour de l’application depuis les réglages.
- La présentation réelle de la boîte de dialogue système et le retour des réglages doivent encore être confirmés sur appareil Android/iOS; ces comportements ne sont pas simulés par les tests CI.
