# Manual test plan

## Scope

Check the sample store's product display and in-memory cart. Checkout, accounts, payment, and persistence are out of scope.

## Scenarios

| ID | Scenario | Steps | Expected result |
|---|---|---|---|
| M-01 | Product list | Open the home page | Three named products and prices are visible |
| M-02 | Add one product | Add Notebook to cart | Cart reports one product type and quantity one |
| M-03 | Add same product twice | Add Notebook twice | One cart row reports quantity two |
| M-04 | Add another product | Add Desk lamp | Cart shows both product types |
| M-05 | Unknown product | Send productId 9999 to the cart API | API returns 400 with a useful error |
| M-06 | Empty cart | Restart the server and open the page | Cart is empty because data is in memory |

## Record a session

Copy this row for every execution: Date/time; browser and OS; scenario ID; result; actual behavior; evidence file; issue ID; tester.

## Defect report template

Title:
Environment:
Preconditions:
Steps to reproduce:
Expected:
Actual:
Frequency:
Evidence:
Severity and priority:
