# Lab 11 — Windows Defender Firewall

**Projet de simulation WinLab, distinct de Microsoft Applied Skills.**

Dans l’historique du 19 décembre 2026 (heure du Québec), le premier objectif est confirmé par capture, le diagnostic RDP est visible et le parcours a avancé jusqu’à l’étape 7. Le score final, l’export et les tests réseau ne sont pas confirmés par une capture. Les étapes suivantes sont la procédure de révision, pas une preuve de validation complète.

## Scénario

DC01 héberge une application métier ; CLIENT01 ne peut plus accéder à Remote Desktop. Rétablir uniquement les accès requis, bloquer Telnet et préparer la journalisation ainsi qu'une sauvegarde.

## Étapes et explications

### 1. Changer le profil réseau

Dans PowerShell administrateur : `Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private`. Vérifier avec `Get-NetConnectionProfile`. Le profil Private correspond au réseau de confiance du scénario ; il ne désactive pas le pare-feu.

### 2. Dépanner Remote Desktop (RDP)

Dans Server Manager → Tools → Windows Defender Firewall with Advanced Security → Inbound Rules, repérer `Temp - block 3389`. Les règles Remote Desktop TCP-In et UDP-In étaient déjà actives et autorisées ; la règle temporaire était active et bloquante. Vérifier TCP 3389 dans Protocols and Ports, puis clic droit → Disable Rule. Conserver la règle désactivée facilite le retour arrière. Tester ensuite RDP depuis CLIENT01 ou `Test-NetConnection DC01 -Port 3389`.

### 3. Autoriser le ping ICMPv4

Dans Inbound Rules, activer la règle **File and Printer Sharing (Echo Request - ICMPv4-In)**. Restreindre Scope → Remote IP addresses au sous-réseau local et Advanced → Private selon le scénario. Tester `ping DC01`. ICMP ne possède pas de port TCP ou UDP ; l’absence de réponse ne prouve pas que le serveur est hors ligne.

### 4. Publier l’application web avec un filtrage précis

Inbound Rules → New Rule → Port → TCP → 8080 → Allow the connection. Cocher Domain et Private uniquement, nommer `Contoso Web App`. Dans Properties → Scope → Remote IP address → These IP addresses, ajouter `192.168.1.0/24`. Vérifier les profils, le port local et la source. Tester depuis le réseau autorisé et, si disponible, depuis un réseau non autorisé.

### 5. Bloquer Telnet en sortie

Outbound Rules → New Rule → Port → TCP → port distant 23 → Block the connection → Domain, Private et Public → nom `Block Telnet`. Telnet transmet ses données sans chiffrement ; préférer une solution sécurisée comme SSH lorsque disponible. Contrôler la direction, le port distant et les trois profils.

### 6. Journaliser les paquets bloqués

Racine du pare-feu → Properties → Private Profile → Logging → Customize. Mettre Log dropped packets sur Yes et la taille maximale à `16384 KB` (16 Mio). Le fichier par défaut est `%systemroot%\system32\LogFiles\Firewall\pfirewall.log`. Examiner les champs action, protocole, adresses et ports pour diagnostiquer un flux bloqué.

### 7. Exporter la stratégie

Créer `C:\Backup` si nécessaire, puis clic droit sur la racine du pare-feu → Export Policy → `C:\Backup\firewall.wfw`. Vérifier la présence du fichier. La sauvegarde porte sur la stratégie, non sur le contenu des journaux. Ne pas importer dans cet exercice : cela risque de remplacer la stratégie courante.

## Captures de l'exercice

![PowerShell : changement du profil Ethernet vers Private et validation 1/7.](winlab-11-profil.webp)

PowerShell : changement du profil Ethernet vers Private et validation 1/7.

![Diagnostic avant correction : règle Temp - block 3389 active, alors que les autorisations RDP existent.](winlab-11-rdp-blocage.webp)

Diagnostic avant correction : règle Temp - block 3389 active, alors que les autorisations RDP existent.

![Consignes WinLab pour les objectifs 4 à 7 : application web, Telnet, journalisation et sauvegarde (avant validation).](winlab-11-objectifs.webp)

Consignes WinLab pour les objectifs 4 à 7 : application web, Telnet, journalisation et sauvegarde (avant validation).

## Dépannage RDP

- Symptôme : accès distant indisponible.
- Diagnostic : les autorisations TCP/UDP RDP existent ; la règle `Temp - block 3389` est active et bloque le trafic.
- Correction proposée : désactiver uniquement cette règle après inspection des paramètres.
- Vérification attendue : `Test-NetConnection DC01 -Port 3389` depuis CLIENT01 puis test RDP. Aucun résultat réseau réel n'est attesté.

## Commandes complémentaires (révision, non attestées comme exécutées)

```powershell
Get-NetConnectionProfile
Get-NetFirewallRule -DisplayName "Temp - block 3389"
Get-NetFirewallRule -DisplayName "Contoso Web App" | Get-NetFirewallPortFilter
Get-NetFirewallRule -DisplayName "Contoso Web App" | Get-NetFirewallAddressFilter
Get-NetFirewallProfile -Profile Private
Test-Path C:\Backup\firewall.wfw
```

## Questions de révision

<details><summary>Pourquoi ajouter une nouvelle règle Allow pour RDP ne résout-il pas nécessairement le problème ?</summary>

Une règle Block explicite contradictoire prime sur une autorisation ordinaire. Identifier et désactiver uniquement la règle bloquante concernée, puis tester.

</details>

<details><summary>Le serveur répond au ping, mais l’application web sur 8080 reste inaccessible. Où chercher ?</summary>

Vérifier que l’application écoute sur TCP 8080, que Contoso Web App est active pour le profil courant et que l’IP source appartient à 192.168.1.0/24.

</details>

<details><summary>Pourquoi bloquer le port distant 23 dans une règle sortante plutôt que le port local ?</summary>

Une connexion Telnet cliente vise le port 23 de la machine distante ; son port source local est généralement éphémère.

</details>

## Documentation

- [Microsoft Learn — règles du pare-feu](https://learn.microsoft.com/windows/security/operating-system-security/network-security/windows-firewall/rules)
- [Microsoft Learn — dépannage du pare-feu](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/troubleshoot-windows-firewall-with-advanced-security-guidance)
- [Microsoft Learn — journalisation](https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/configure-logging)

[Retour au portfolio](https://wassim-18.github.io/Portfolio/lab-windows-server.html#lab-11)
