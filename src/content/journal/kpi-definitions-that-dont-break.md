---
title: "KPI definitions that don’t break every meeting"
description: "A practical checklist for KPI definitions that stay consistent across teams, dashboards and time."
date: 2025-12-01
kind: essay
tags: ["metrics", "bi", "stakeholders"]
---

Most KPI problems aren’t SQL problems. They’re definition problems.

Good KPIs have a clear **grain**, clear **inclusions and exclusions**, and clear **ownership**. If any of those are fuzzy, your dashboard becomes a debate club.

## My default checklist

| Field | Question it answers |
| --- | --- |
| Metric name | What do we call it, everywhere? |
| Business question | What decision does this number drive? |
| Numerator / denominator | For ratios: what exactly is on top and bottom? |
| Time window | Trailing 7 days? Calendar month? |
| Grain | Per user, per order, per session? |
| Filters | Who or what is excluded, and why? |
| Edge cases | Refunds, test accounts, nulls, timezones |
| QA queries | The SQL that proves the number is right |

## Why this matters more with AI

The same discipline applies to LLM systems. An eval is a KPI definition for model behavior: if “good answer” isn’t written down with edge cases and a QA set, every review turns into opinions.
