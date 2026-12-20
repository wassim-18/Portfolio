# Lab 12 — File Server with Server Manager

Les six objectifs sont validés dans le simulateur WinLab le 20 décembre 2026. La capture finale montre « Lab complete » et « 6 of 6 ». Il ne s’agit pas de tests d’accès réalisés sur un réseau d’entreprise réel.

## Scénario

Préparer un espace ReFS pour Engineering, étendre Archive, créer un partage avec restrictions d'accès et retirer un partage obsolète.

## Configuration graphique et explications

### 1. Créer le volume Projects (P:)

Dans Server Manager → File and Storage Services → Volumes → Disks / Volumes, sélectionner Disk 1 (40 Go) et lancer New Volume. Choisir la totalité de l'espace, la lettre `P:`, le label `Projects`, **ReFS** et une unité d'allocation de 64 Ko. Si un volume existe déjà, vérifier sa lettre, sa capacité et son système de fichiers avant toute opération : ne pas reformater à l'aveugle.

### 2. Étendre le volume Archive (V:)

Dans Volumes, clic droit sur `V: Archive` → Extend Volume. Utiliser l'espace libre restant sur Disk 2, pour passer de 5 à 20 Go. Vérifier que la capacité a augmenté sans recréer le volume.

### 3. Créer le partage sécurisé Engineering

Shares → Tasks → New Share → SMB Share - Quick. Choisir `P:\Shares\Engineering` et nommer le partage `Engineering`. Dans Customize permissions → Share, retirer Everyone, donner Change à `Engineering Staff` et Full Control à `Administrators`. L'adresse réseau devient `\\DC01\Engineering`. Les autorisations du partage et du système de fichiers doivent toutes deux permettre l'action.

### 4. Activer ABE (Access-Based Enumeration)

Dans Shares, clic droit Engineering → Properties → Settings → Enable access-based enumeration. ABE ne montre aux utilisateurs que les éléments auxquels ils ont accès ; elle ne leur attribue pas de droits supplémentaires.

### 5. Exiger le chiffrement SMB

Dans les mêmes propriétés → Settings, cocher Encrypt data access, puis Apply. Le chiffrement SMB protège les échanges entre le poste et le serveur, pas les fichiers au repos. Les clients doivent supporter le chiffrement SMB pour accéder au partage.

### 6. Fermer le partage OldData sans supprimer les données

Dans Shares, sélectionner OldData → Stop Sharing (ou Remove Share). Vérifier que `\\DC01\OldData` n'est plus publié et que `C:\OldData` est conservé. Ne pas supprimer le dossier dans l'explorateur.

## Troubleshooting

Disk 1 n'affichait plus d'espace non alloué. Vérifier l'existence et les propriétés du volume avant toute recréation. Le guide a ensuite validé P: et V:. Pour un partage inaccessible, vérifier séparément les autorisations SMB, les ACL, le profil d'accès et la compatibilité du client avec le chiffrement. Ne jamais désactiver la sécurité pour masquer un problème.

## Captures

![Les volumes Projects (P:) et Archive (V:) sont présents et les deux objectifs sont validés.](winlab-12-volumes.webp)

Les volumes Projects (P:) et Archive (V:) sont présents et les deux objectifs sont validés.

![Assistant New Share : création du partage SMB Engineering et autorisations réussies.](winlab-12-partage.webp)

Assistant New Share : création du partage SMB Engineering et autorisations réussies.

![WinLab confirme 6/6, Lab complete. Engineering reste publié ; OldData a disparu de la liste des partages.](winlab-12-validation.webp)

WinLab confirme 6/6, Lab complete. Engineering reste publié ; OldData a disparu de la liste des partages.

## Questions de révision

<details><summary>ABE est activée. Cela suffit-il à protéger les fichiers si les ACL sont trop larges ?</summary>

Non. ABE masque les noms des éléments non autorisés. Les ACL du système de fichiers et les permissions SMB contrôlent réellement l'accès.

</details>

<details><summary>Quelle différence entre chiffrement SMB et chiffrement au repos ?</summary>

SMB chiffre les échanges réseau. Un mécanisme distinct, par exemple BitLocker selon le volume et le scénario, protège les données stockées.

</details>

<details><summary>Un utilisateur a Change sur le partage mais seulement Lecture sur le dossier. Peut-il modifier un fichier ?</summary>

Non. L'accès distant doit être autorisé aux deux niveaux.

</details>

<details><summary>Pourquoi retirer OldData via Stop Sharing au lieu de supprimer le dossier ?</summary>

Cela cesse de publier le chemin réseau sans effacer le contenu local. Dans ce scénario, le simulateur confirme également la conservation du dossier.

</details>

## Documentation

- [Microsoft Learn : ReFS](https://learn.microsoft.com/windows-server/storage/refs/refs-overview)
- [Microsoft Learn : paramètres SMB](https://learn.microsoft.com/powershell/module/smbshare/set-smbshare)
- [Microsoft Learn : propriétés d’un partage](https://learn.microsoft.com/powershell/module/smbshare/new-smbshare?view=windowsserver2022-ps)

[Retour au portfolio](https://wassim-18.github.io/Portfolio/lab-windows-server.html#lab-12)
