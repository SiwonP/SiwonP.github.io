---
title: 'Hello, world: what this blog is about'
description: 'A placeholder first post: what I will write about here, and a quick check that code highlighting works.'
pubDate: 2026-12-02
category: dev
tags: ['meta', 'astro']
---

> This is a placeholder post. Replace or delete it once the first real article is out.

Welcome! Once a month I'll publish a hands-on write-up from my day-to-day work across
**software development, data engineering, data science, infrastructure and AI**.

Expect things like:

- how to make query engines and catalogs agree on who can see what,
- data platform patterns that held up in production (and the ones that didn't),
- small, reproducible experiments with models and tooling.

## Code highlighting check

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

```rego
package example.authz

default allow := false

allow if input.user.roles[_] == "analyst"
```

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: hello
data:
  greeting: "hello, world"
```

Subscribe via [RSS](/rss.xml) to get new posts.
