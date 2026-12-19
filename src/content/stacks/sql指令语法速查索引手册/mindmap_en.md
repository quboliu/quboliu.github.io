# **SQL Command Syntax Quick Reference**

## Sketching the Expected Result

### What One Row Represents
- List expected product **primary keys** to spot omissions and duplicates
- Foreign keys link products to categories and normalization reduces repeated category data

### From Table Definitions to Products
- `CREATE TABLE` declares columns and `ALTER TABLE` changes table structure
- Add samples with `INSERT` and preview matching rows before updating
- `SELECT` chooses output columns and `DISTINCT` removes duplicate projected rows

## Which Products Qualify

### Stationery or Food Priced Above Ten
- `AND` binds before `OR`, so omitted parentheses can admit cheap food
- Group both categories in **parentheses** before applying `AND price > 10`
- Test an item priced exactly ten to distinguish `>` from `>=`

### Unknown Values and Text Patterns
- Use `IS NULL` for missing prices, since zero is a known price
- Ordinary comparisons with `NULL` can yield unknown and `WHERE` retains only true results
- In `LIKE`, `%` matches any length and `_` matches one character

## When to Count and Sort

### Joins and Set Operations
- A **join** repeats a product for each matching detail row
- `UNION` removes duplicate rows and `UNION ALL` retains every occurrence

### From Details to Categories
- `WHERE` selects details before `GROUP BY` forms categories
- `COUNT(price)` counts only rows with a known price
- `HAVING` can filter whole groups by their totals

### Ordering and Pagination
- Break price ties by product ID for stable pagination
- Check `LIMIT` offset and count against the expected first row of page two

## Looking Up Dialects by Task

### Statements, Operators and Functions
- Choose a section by whether the task defines objects, combines predicates or converts values
- Display product names beside `POSITION` results and check absent substrings

### Checking Portability
- Check **dialect labels** across five systems, two of which appear in the `LIMIT` entry
- Test argument order and boundary inputs separately in `MySQL` and `PostgreSQL`
