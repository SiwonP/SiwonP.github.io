---
title: 'Bonjour le monde : de quoi parle ce blog'
description: 'Un premier article provisoire : ce que je vais écrire ici, et un test rapide de la coloration syntaxique.'
pubDate: 2026-12-02
category: dev
tags: ['meta', 'astro']
---

> Ceci est un article provisoire. Remplace-le ou supprime-le une fois le premier vrai article publié.

Bienvenue ! Une fois par mois, je publierai un retour d’expérience concret tiré de mon travail
en **développement, data engineering, data science, infrastructure et IA**.

Au programme :

- comment faire en sorte que moteurs de requête et catalogues s’accordent sur qui voit quoi,
- des patterns de plateforme data qui ont tenu en production (et ceux qui n’ont pas tenu),
- de petites expériences reproductibles avec des modèles et des outils.

## Test de coloration syntaxique

```python
from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("hello").getOrCreate()
df = spark.range(10).withColumnRenamed("id", "n")
df.filter("n % 2 = 0").show()
```

```sql
SELECT region, count(*) AS orders
FROM iceberg.sales.orders
WHERE order_date >= DATE '2026-01-01'
GROUP BY region;
```

Abonne-toi au [flux RSS](/fr/rss.xml) pour suivre les nouveaux articles.
