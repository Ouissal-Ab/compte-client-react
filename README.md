# Gestion des Comptes Bancaires

## Objectif

L'objectif de ce TP est de créer une interface web simple qui communique avec un service de gestion de comptes bancaires. Elle permet de :

- afficher la liste des comptes existants ;
- ajouter un nouveau compte à l'aide d'un formulaire ;
- voir la liste se mettre à jour après chaque ajout.

## Captures d'écran

### 1. Données renvoyées par le service

![Données renvoyées par le service](Screenshots/Image1.png)

Le service renvoie trois comptes. Chaque compte possède un identifiant, un solde, une date de création et un type (courant ou épargne).

### 2. Page principale

![Page principale](Screenshots/Image2.png)

La page contient le formulaire d'ajout en haut et la liste des comptes en dessous. Les trois comptes existants sont affichés dans le tableau.

> Les soldes diffèrent de ceux de la première capture, car les données ont changé après le redémarrage du service.

### 3. Ajout d'un compte

![Ajout d'un compte](Screenshots/Image3.png)

Un compte épargne avec un solde de 5000 et la date du 21/11/2026 est saisi dans le formulaire. Le message « Compte ajouté » confirme l'enregistrement.

### 4. Liste mise à jour

![Liste mise à jour](Screenshots/Image4.png)

Le nouveau compte apparaît dans la liste avec l'identifiant 4, et le formulaire est vidé pour permettre une nouvelle saisie.