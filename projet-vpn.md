# VPN et segmentation réseau

**Travaux pratiques d’administration réseau · Wassim Ben Younes**

Objectif : séparer les usages sur le réseau local, puis fournir un accès distant limité aux services nécessaires. Le scénario associe des exercices Cisco sur la segmentation et le routage, et un laboratoire OpenVPN sur Linux.

| Volet | Ce que je travaille | Comment le vérifier |
| --- | --- | --- |
| Segmentation | VLAN, liaisons trunk, routage entre réseaux | Confirmer le VLAN et la passerelle du poste |
| Filtrage | Contrôler les échanges entre segments | Tester un flux attendu et constater le blocage d’un flux non autorisé |
| Accès distant | Connexion client OpenVPN, routes et accès aux services | Vérifier l’établissement du tunnel et l’accès à la seule ressource prévue |

Le schéma et les vérifications décrivent la démarche de laboratoire. Les configurations complètes et les relevés des tests ne sont pas joints à cette fiche.

[Retour au projet dans le portfolio](https://wassim-18.github.io/Portfolio/#projet-vpn)
