---
title: "SQL Command Syntax Quick Reference"
oneLiner: "Learn filtering and grouping from a product table, then check individual syntax entries for support across five database systems."
prerequisites: "Know what rows and columns are and how to run a statement in a database client."
readingApproach: "Predict which products qualify. Look up the examples and supported systems in Chapters 4 through 6, changing one condition at a time."
sourceDigest: "deebf988e03e14836139b23dcca9096c15ed98ee88cd1c9d1354c326dc22a5b6"
---

## Book Abstract

A store wants a list of office supplies or food items priced above ten. Combine the price test and the two categories with AND and OR without thinking about precedence, and cheap food may slip into the results. Deng Shichang uses a product table small enough to count the expected rows by hand before checking how the database interprets the expression.

The introductory part builds test data, selects columns, and restricts results. Readers can change a query a little at a time to explore comparisons, logical operators, nulls, and wildcards. Sorting, grouping, and queries across tables follow. The reference section reorganizes the material for lookup, separating data manipulation and object definitions from operators and functions.

Each entry identifies the applicable systems above the syntax, explanation, and examples. The LIMIT entry names MySQL and PostgreSQL before discussing starting positions and row counts. The POSITION example prints product names beside the calculated locations of a substring. Readers can check immediately which names contain the letters they searched for. The first edition uses MySQL for practice and identifies other products in the entries. When moving a query between versions, test boundary inputs and return values on the destination system.

## Mental Models

- **Predict the result table**: Write down the expected product IDs and locate the first unexpected or missing row in the output.
- **Identify the unit of a row**: Label each intermediate row as a product, a pair of products or a category before deciding where to count.
- **Look up an operation by purpose**: Choose a statement, operator or function, filter by database product and verify the result on a small table.

## Core Theses

- **Condition grouping**: Enclose both product categories in parentheses before applying the price threshold. The same price test then applies to either category.
- **Null tests**: Use IS NULL to detect a missing price, even when zero is a valid price. Ordinary equality cannot retrieve all the missing values.
- **Group filtering**: WHERE selects the detail rows that enter a calculation. HAVING selects groups by their totals. Moving a condition can change the inputs.
- **Dialect labels**: Product labels narrow the search. Even for a simple request to return a few rows, check the keyword, argument positions, and applicable systems separately.

## Chapter Guide

1. **Chapter 1 — Databases and SQL at a Glance**: Different forms of data motivate database use and introduce the history of SQL and major products.
2. **Chapter 2 — Relational Database Fundamentals**: Keys and set operations describe relationships between tables. Normalization exposes redundant storage.
3. **Chapter 3 — SQL Fundamentals**: Statement categories, constants and types lead into expressions, compound conditions and queries.
4. **Chapter 4 — Data Language Syntax**: Look up statements by category, from SELECT clauses to changes in table definitions.
5. **Chapter 5 — Operators**: Compare arithmetic, comparison, bitwise, logical and set operators alongside null tests and conditional expressions.
6. **Chapter 6 — Function Syntax**: Check arguments and output for aggregates, strings, dates, conversions, numerical calculations and ranking functions.
