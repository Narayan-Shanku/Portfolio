---
title: "Dimensional modeling quick notes: grain first, always"
description: "If you define grain early, you avoid 80% of downstream BI chaos."
date: 2025-10-28
kind: til
tags: ["data-modeling", "sql"]
---

Define the grain before writing queries. Is the fact table per order, per line item, per session, per day?

Once grain is stable, dimensions become predictable and measures become trustworthy.

```sql
-- Grain: one row per order line item
CREATE TABLE fact_order_line (
  order_id      BIGINT       NOT NULL,
  line_number   INT          NOT NULL,
  date_key      INT          NOT NULL REFERENCES dim_date(date_key),
  product_key   INT          NOT NULL REFERENCES dim_product(product_key),
  customer_key  INT          NOT NULL REFERENCES dim_customer(customer_key),
  quantity      INT          NOT NULL,
  net_amount    DECIMAL(12,2) NOT NULL,
  PRIMARY KEY (order_id, line_number)
);
```

The primary key *is* the grain statement. If you can’t write it, you haven’t decided the grain yet.
