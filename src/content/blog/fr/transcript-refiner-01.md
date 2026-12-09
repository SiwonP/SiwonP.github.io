---
title: 'Après Whisper : apprendre à corriger sans réécrire'
description: 'Premier carnet de bord de Cephal Transcript Refiner : des reprises à l’oral, des homophones et un test pour savoir quand laisser le texte tranquille.'
pubDate: 2026-12-09
category: ai
tags: ['cephal', 'whisper', 'fine-tuning']
draft: true
---

« Quatre, euh non trois balais. » Si je dicte ça dans Cephal, je veux relire « trois balais ». Whisper n’a pas forcément fait d’erreur : j’ai bien dit les deux nombres. Mais dans ma note, je veux retrouver la quantité que j’ai finalement choisie.

À l’inverse, « trois ou quatre balais » doit rester tel quel. Et si je dis « prendre trois balais, pas quatre », le « pas quatre » fait partie de la consigne. Si un modèle se contente de garder le dernier nombre, il réussit le premier exemple et se trompe sur les deux autres.

C’est le point de départ de **Cephal Transcript Refiner**, une expérience que je vais documenter ici. Whisper fait la transcription. Ensuite, un petit modèle de texte essaie de corriger seulement ce qui doit l’être, sur le PC, sans envoyer la dictée à un service distant.

## Deux corrections, pas plus

Pour le premier essai, je me limite aux quantités corrigées explicitement et aux homophones que le contexte permet de trancher. « Boire un vert d’eau » peut devenir « boire un verre d’eau ». En revanche, « un verre vert » n’a besoin d’aucune correction. Dans « j’ai vu un ver », je n’ai pas assez d’indices pour changer le mot.

Pas de résumé, de titres ni de listes Markdown pour ce premier essai. Si la phrase ne contient rien à corriger, le résultat attendu est exactement la transcription d’origine. Ce sera un critère du test, pas seulement une consigne dans le prompt.

## Le test avant l’entraînement

Le script de génération est prêt. L’idée est d’utiliser un LLM via Azure OpenAI pour fabriquer des exemples fictifs, avec autant de pièges à laisser intacts que de corrections à faire. Le modèle qui corrigera les dictées dans Cephal tournera, lui, en local. Je commencerai par relire un petit lot généré avant de viser **2 000 exemples d’entraînement et 240 de validation**.

Pour le test, je vise **120 dictées écrites pour l’expérience**, sans notes personnelles. Je les ferai passer dans Whisper, puis j’annoterai le texte qu’il produit réellement. Si Whisper a déjà écrit « un verre d’eau », le bon résultat du refiner est de ne rien changer.

Je veux d’abord comparer la transcription brute, une petite règle et un modèle de base avec un prompt. Si la règle couvre déjà les reprises utiles, inutile d’entraîner un modèle juste pour ça. Si je poursuis, je comparerai deux fine-tunings sur les mêmes dictées : quantités seules, puis quantités et homophones. Je compterai séparément les corrections réussies, les erreurs laissées en place et les erreurs introduites. Une quantité changée sans raison compte davantage à mes yeux qu’un « euh non » oublié.

## La suite

À ce stade, le code est prêt à essayer, mais je n’ai pas encore de résultat d’entraînement à présenter. Pour le prochain billet, je veux partir d’exemples que Whisper a réellement produits : où la règle suffit, où le modèle apporte quelque chose, et combien de temps il ajoute sur CPU sous Linux. Windows viendra ensuite, avec les mêmes entrées.
