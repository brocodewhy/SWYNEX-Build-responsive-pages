# Validation Report — Form & Flow

## Objective

To verify that the service booking website correctly handles normal, empty and invalid input data.

## Test Case 01 — Normal Input

**Input:** Original dataset containing 24 service records.

**Expected Result:** All 24 valid service records should load and appear as service cards.

**Observed Result:** All 24 service records were displayed. Desktop and mobile layouts were checked. Search, filtering and booking confirmation interactions were also tested.

**Status:** PASS

**Evidence:** Save a screenshot of the normal service catalogue as `test-01-normal-input.png`.

## Test Case 02 — Empty Input

**Input:** An empty JSON array (`[]`) in `data/services.json`.

**Expected Result:** No service cards should be displayed. The application should show an appropriate empty-state message.

**Observed Result:** No service cards were displayed. The website showed:

"No services match those filters. Try a different search or time."

**Status:** PASS

**Evidence:** `test-02-empty-input.png`

## Test Case 03 — Invalid Duration

**Input:** A service record containing `duration_min: -5`.

**Expected Result:** The application should reject the invalid service record and display a validation error instead of rendering the service list.

**Observed Result:** The application detected one invalid service record and displayed an error message stating that the service list could not be loaded because one record failed validation.

**Status:** PASS

**Evidence:** `test-03-invalid-duration.png`

## Summary

| Test | Result |
|---|---|
| Normal input | PASS |
| Empty input | PASS |
| Invalid duration | PASS |

All three validation scenarios were manually tested in the local browser.

The original dataset was restored after testing to ensure that the application loads the complete service catalogue.

## Notes

- The invalid test data was used only for validation.
- The original practice dataset was preserved separately.
- The working JSON file was restored after testing.
- Screenshots should be retained in the evidence folder for review.
