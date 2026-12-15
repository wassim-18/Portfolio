# Déploiement d’un serveur web IIS et configuration HTTPS

Lab Windows Server 2025 réalisé dans [WinLab](https://github.com/Flametossed/WinLab), simulateur indépendant. **Résultat : 8 objectifs sur 8.** Le résultat porte sur le scénario simulé, pas sur un déploiement réel.

## Architecture du lab

```text
DC01 (192.168.1.10) — IIS
├─ Intranet : intranet.contoso.local — HTTP 80 et HTTPS 443
└─ Reports  : HTTP 8080 — navigation de répertoire activée pour l’exercice
```

## Étapes réalisées

1. **Installer IIS.** Dans Server Manager, ajouter le rôle Web Server (IIS) et ses outils de gestion. Ouvrir IIS Manager sur DC01.
2. **Créer le site Intranet.** Dans Sites, créer Intranet, l’associer à son dossier et configurer sa liaison HTTP sur le port 80.
3. **Configurer les pools d’applications.** Associer les sites à leurs pools selon les consignes du scénario. Un pool exécute une ou plusieurs applications IIS dans ses propres processus.
4. **Configurer le DNS interne.** Associer intranet.contoso.local à l’adresse du serveur IIS dans le DNS du lab. Le DNS trouve le serveur ; la liaison IIS détermine le site qui répond.
5. **Configurer le document par défaut.** Dans Intranet → Default Document, indiquer la page à servir lorsque l’adresse ne précise pas de fichier.
6. **Créer le site Reports.** Configurer Reports sur le port 8080. Activer Directory Browsing uniquement pour Reports dans le cadre de l’exercice.
7. **Autoriser 8080/TCP.** Sur DC01, créer une règle entrante pour le port TCP 8080 dans le pare-feu Windows, sans désactiver le pare-feu.
8. **Ajouter HTTPS à Intranet.** Créer un certificat autosigné pour intranet.contoso.local, puis l’associer à la liaison HTTPS sur le port 443 avec ce même nom d’hôte.

## Dépannage : la liaison HTTPS n’était pas validée

- **Symptôme :** L’objectif HTTPS restait décoché dans WinLab.
- **Diagnostic :** Le certificat créé depuis IIS portait le nom du serveur, dc01.contoso.local, au lieu de celui du site. Après avoir créé le bon certificat, le champ Host name de la liaison HTTPS était encore vide.
- **Correction :** Créer le certificat au bon nom, puis ouvrir IIS Manager → Sites → Intranet → Bindings → modifier la liaison HTTPS. Renseigner intranet.contoso.local dans Host name, garder le port 443 et sélectionner le certificat correspondant.
- **Vérification :** Le guide WinLab a affiché « Objective complete (8 of 8) », puis « Lab complete ». Aucun test d’accès depuis CLIENT01 n’a été effectué.

Commande utilisée pour créer le certificat dans le magasin personnel de l’ordinateur :

```powershell
New-SelfSignedCertificate -DnsName intranet.contoso.local -CertStoreLocation Cert:\LocalMachine\My
```

Un certificat autosigné convient à l’exercice. Un avertissement de confiance reste possible même si le nom est correct. En production, utiliser un certificat émis par une autorité approuvée par les clients. SNI sert à choisir le bon certificat lorsque plusieurs sites HTTPS partagent l’adresse IP et le port 443.

## Captures d’écran

![IIS affiche un certificat autosigné délivré à intranet.contoso.local](winlab-iis-certificat.webp)

Le certificat couvre le nom du site ; le navigateur ne lui fait pas automatiquement confiance.

![Liaison HTTPS sur 443 avec le bon certificat et le champ Host name encore vide](winlab-iis-liaison-avant.webp)

Avant correction : le bon certificat est sélectionné, mais le nom d’hôte est encore vide.

![WinLab : objectif HTTPS validé, 8 sur 8 et Lab complete](winlab-iis-validation.webp)

Après correction : WinLab confirme l’objectif HTTPS et la fin du lab (8/8).

[Voir la fiche dans le portfolio](https://wassim-18.github.io/Portfolio/lab-windows-server.html#lab-iis)
