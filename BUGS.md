# PageNest - Bug Tracking

This document records bugs identified during the development and testing of PageNest, including their reproduction steps, expected results, actual results, severity, fixes, and retesting status.

---

## 1. Bug Reports

### Bug B001: Modal Layout Issue on Mobile Screens

**Steps to Reproduce:**
1. Open the Explore Books page.
2. Set the viewport width to 360px.
3. Open a book details modal.

**Expected Result:** The modal should fit within the screen without layout issues.

**Actual Result:** The modal layout did not display correctly at 360px.

**Severity:** Medium

**Status:** Fixed

**Fixed In Commit:** `c616d97` – feat: implement reading list management and statistics

**Re-tested:** Yes

---

### Bug B002: Book Details Modal Keyboard Accessibility

**Steps to Reproduce:**
1. Open the Explore Books page.
2. Open a book details modal.
3. Try navigating the modal using the keyboard.
4. Press the Escape key.

**Expected Result:** Keyboard focus should remain inside the modal. Pressing Escape should close it and return focus to the previously selected element.

**Actual Result:** Keyboard focus management and Escape-to-close functionality were missing.

**Severity:** Medium

**Status:** Fixed

**Fixed In Commit:** `7a7769e` – fix: improve accessibility across PageNest

**Re-tested:** Yes

---

### Bug B003: Reading List Filter Accessibility State

**Steps to Reproduce:**
1. Open the Reading List page.
2. Click the Currently Reading filter.
3. Inspect the button's `aria-pressed` attribute.

**Expected Result:** The selected filter should have `aria-pressed="true"`, while the other filters should have `aria-pressed="false"`.

**Actual Result:** The selected state was not dynamically updated in the accessibility attribute.

**Severity:** Medium

**Status:** Fixed

**Fixed In Commit:** `7a7769e` – fix: improve accessibility across PageNest

**Re-tested:** Yes

---

### Bug B004: Invalid localStorage Data Crashes Reading List

**Affected File:** `js/storage.js`

**Steps to Reproduce:**
1. Open the PageNest application.
2. Open browser Developer Tools.
3. Navigate to the Console tab.
4. Set the reading list localStorage value to invalid JSON using:

   `localStorage.setItem("pagenest-reading-list", "invalid data");`

5. Refresh the Reading List page.

**Expected Result:**

The application should handle invalid saved data gracefully and display an empty reading list without crashing.

**Actual Result:**

`JSON.parse()` threw a SyntaxError when reading invalid localStorage data, preventing the Reading List from loading normally.

**Root Cause:**

The `getReadingList()` function did not handle JSON parsing errors.

**Fix Applied:**

Added a `try...catch` block to `getReadingList()`. If parsing fails, the function logs the error and returns an empty array.

**Severity:** Medium

**Status:** Fixed

**Fixed In Commit:** `350af7d` – fix: handle corrupted reading list data

**Re-tested:** Yes

---

### Bug B005: Reading Progress Validation Shows Generic Error Message

**Steps to Reproduce:**
1. Open the Reading List page.
2. Change a book's status to Currently Reading.
3. Enter invalid page numbers, such as completed pages greater than total pages or negative completed pages.

**Expected Result:**

The application should display a specific validation message explaining why the entered values are invalid.

**Actual Result:**

The application displayed the same generic validation message for different invalid inputs.

**Root Cause:**

All validation conditions were handled using a single conditional block with one alert message.

**Fix Applied:**

Separated the validation conditions and added specific error messages for:
- Total pages must be at least 1.
- Completed pages cannot be negative.
- Completed pages cannot exceed total pages.

**Severity:** Low

**Status:** Fixed

**Fixed In Commit:** `2a08b4f` – improve: add specific reading progress validation

**Re-tested:** Yes

---

### Bug B006: Insufficient Horizontal Spacing on Reading List

**Steps to Reproduce:**
1. Open the PageNest Reading List page.
2. Check the page heading, statistics cards, reading completion section, and empty-state message.
3. Observe the layout at desktop and mobile viewport sizes.

**Expected Result:**

The Reading List content should have sufficient horizontal spacing from the screen edges and display comfortably on desktop and mobile devices.

**Actual Result:**

Some Reading List content appeared too close to the left and right screen edges on desktop and mobile layouts.

**Root Cause:**

The Reading List content did not have sufficient horizontal padding across viewport sizes.

**Fix Applied:**

Added horizontal padding to `.reading-list-content` and responsive spacing adjustments for smaller screens.

**Severity:** Low

**Status:** Fixed

**Fixed In Commits:**
- `e3f6646` – fix: improve reading list responsive spacing
- `5ce1816` – fix: improve desktop reading list spacing

**Re-tested:** Yes

---

### Bug B007: Missing Favicon Resource

**Steps to Reproduce:**
1. Open the deployed PageNest website.
2. Run a Lighthouse audit using Chrome DevTools.
3. Check the Best Practices audit details.

**Expected Result:**

The browser should load the PageNest favicon successfully without generating a 404 resource error.

**Actual Result:**

The browser requested a missing `favicon.ico` resource, resulting in a 404 error that was reported in the Lighthouse audit.

**Root Cause:**

A favicon had not been created or linked to the application's HTML pages.

**Fix Applied:**

- Created a custom `favicon.svg` using the PageNest colour palette.
- Added the favicon reference to `index.html`.
- Added the correct relative favicon paths to `pages/explore.html` and `pages/reading-list.html`.

**Severity:** Low

**Status:** Fixed

**Fixed In Commit:** `d365327` – fix: add PageNest favicon

**Re-tested:** Yes

The Lighthouse audit was performed again, and the Best Practices score improved from 96 to 100.

---

## 2. API Data Limitations and Fallback Handling

Some book information returned by the Open Library API may be unavailable. PageNest handles these cases with fallback messages.

| ID | Observation | Expected Handling | Actual Handling | Status |
|---|---|---|---|---|
| API01 | Missing book cover images | Display a fallback placeholder. | Cover Unavailable placeholder appears. | Handled |
| API02 | Missing book descriptions | Display a fallback message. | Description not available message appears. | Handled |
| API03 | Category has no matching books | Display a helpful empty-state message. | No books found message appears. | Handled |

These are API data limitations rather than confirmed application defects and are not counted as application bugs.

---

## 3. Bug Summary

| Category | Count |
|---|---:|
| Actual Bugs Identified | 7 |
| Critical | 0 |
| High | 0 |
| Medium | 4 |
| Low | 3 |
| Fixed | 7 |
| Pending | 0 |
| API Data Limitations Handled | 3 |

---

## 4. Conclusion

The seven identified application issues were fixed and retested.

The mobile modal layout issue was addressed through responsive CSS improvements. Accessibility improvements were implemented for the book details modal and Reading List filters.

The application also handles corrupted localStorage data and provides specific validation messages for invalid reading progress inputs.

The Reading List spacing was improved across desktop and mobile layouts.

The missing favicon resource identified during the Lighthouse audit was resolved by creating and linking a custom SVG favicon across all three HTML pages.

PageNest also includes fallback handling for missing book covers, descriptions, and category search results returned by the Open Library API.

All documented application bugs are currently fixed and have been retested.