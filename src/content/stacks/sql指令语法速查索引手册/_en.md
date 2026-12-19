---
title: "SQL Command Syntax Quick Reference"
oneLiner: "Learn filtering and grouping from a product table, then check individual syntax entries for support across five database systems."
prerequisites: "Know what rows and columns are and how to run a statement in a database client."
readingApproach: "Predict which products qualify. Look up the examples and supported systems in Chapters 4 through 6, changing one condition at a time."
sourceDigest: "e1e05ac98f7e7bcc528a89c1318e162da8493f91c40a147fc0e98d32bdeb23fb"
---

## Extended Abstract

A store wants a list of office supplies or food items priced above ten. Combine the price test and the two categories with AND and OR without thinking about precedence, and cheap food may slip into the results. Deng Shichang uses a product table small enough to count the expected rows by hand before checking how the database interprets the expression.

The introductory part builds test data, selects columns, and restricts results. Readers can change a query a little at a time to explore comparisons, logical operators, nulls, and wildcards. Sorting, grouping, and queries across tables follow. The reference section reorganizes the material for lookup, separating data manipulation and object definitions from operators and functions.

Each entry identifies the applicable systems above the syntax, explanation, and examples. The LIMIT entry names MySQL and PostgreSQL before discussing starting positions and row counts. The POSITION example prints product names beside the calculated locations of a substring. Readers can check immediately which names contain the letters they searched for.

## Key Pillars

- **Condition grouping** puts both product categories inside parentheses before applying the price threshold. The same price test then applies to either category.
- **Null tests** distinguish an unknown field from an empty string or a numeric zero. Ordinary equality cannot retrieve all the missing values.
- **Group filtering** separates the choice of detail rows that enter a calculation from the choice of groups that qualify by their totals. Moving a condition can change the inputs.
- **Dialect labels** narrow a search. Even for a simple request to return a few rows, check the keyword, argument positions, and applicable systems separately.

## Distinctive Value & Scope

The combination of introductory exercises and individual entries suits readers who remember the operation but have forgotten the syntax. The first edition uses MySQL for practice and identifies other products in the entries. When moving a query between versions, test boundary inputs and return values on the destination system.
