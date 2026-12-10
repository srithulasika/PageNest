# PageNest - Testing Documentation

## 1. Testing Overview

PageNest was tested manually to verify its functionality, usability, accessibility, responsiveness, and error handling.

- **Testing Type:** Manual Testing
- **Browser:** Google Chrome
- **Testing Environment:** Deployed application using Google Chrome
- **Responsive Viewports:** 360px, 768px, 1200px

## 2. Test Cases

| Test ID | Test Scenario | Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC01 | Open the Home page | 1. Open the PageNest live URL. 2. Wait for the page to load. 3. Check the layout and navigation links. | Home page loads with the correct layout and navigation. | Home page loaded successfully. | Pass |
| TC02 | Load books from Open Library API | 1. Open the Explore page. 2. Wait for the API request to complete. 3. Check the displayed book cards. | Books should load and appear in the Explore page. | Books loaded successfully. | Pass |
| TC03 | Search for a book by title or author | 1. Open the Explore page. 2. Enter a book title in the search field. 3. Check the results. 4. Repeat with an author name. | Matching books should be displayed. | Search returned matching books. | Pass |
| TC04 | Search using an unavailable keyword | 1. Open the Explore page. 2. Enter a keyword that will not return matching books. 3. Check the results area. | A no-books-found message should appear. | No-books-found message appeared and pagination was hidden. | Pass |
| TC05 | Filter books by subject | 1. Open the Explore page. 2. Select a subject from the category filter. 3. Check the displayed books. | Books matching the selected subject should appear. | Subject filtering worked correctly. | Pass |
| TC06 | Navigate through pagination | 1. Open the Explore page. 2. Find a search or category result with multiple pages. 3. Click the next page. 4. Check the displayed books. | Users should be able to move between book result pages. | Pagination worked correctly. | Pass |
| TC07 | Open book details | 1. Open the Explore page. 2. Select a book. 3. Click its details button. 4. Check the modal information. | The modal should display the selected book's information. | Book details appeared successfully. | Pass |
| TC08 | Test API error handling | 1. Open the Explore page. 2. Simulate an API request failure by blocking the request or disconnecting the network. 3. Check the displayed message. | A friendly error message should appear when the API request fails. | Error message appeared when the API request was blocked. | Pass |
| TC09 | Add a book to the Reading List | 1. Open the Explore page. 2. Select a book. 3. Click the Add to Reading List button. 4. Open the Reading List page. | The selected book should be saved to the Reading List. | Book was added successfully. | Pass |
| TC10 | Change a book's reading status | 1. Open the Reading List page. 2. Select a book. 3. Change its reading status. 4. Check the updated status. | The selected reading status should be updated. | Reading status updated successfully. | Pass |
| TC11 | Filter books in the Reading List | 1. Add books with different reading statuses. 2. Open the Reading List page. 3. Select a status filter. 4. Check the displayed books. | Only books matching the selected status should appear. | Reading List filters worked correctly. | Pass |
| TC12 | Update individual reading progress | 1. Open the Reading List page. 2. Select a book with page tracking available. 3. Enter valid total and completed page numbers. 4. Check the progress percentage. | Valid page numbers should update reading progress. | Reading progress and percentage updated correctly. | Pass |
| TC13 | Test invalid reading progress values | 1. Open the Reading List page. 2. Enter total pages as 100 and completed pages as 120. 3. Repeat with completed pages as -10. 4. Repeat with total pages as 0. | Each invalid input should be rejected with a specific validation message. | Appropriate validation messages appeared for each invalid input. | Pass |
| TC14 | Test dark and light themes | 1. Open PageNest. 2. Switch between dark and light themes. 3. Refresh the page. 4. Check whether the selected theme remains active. | Theme should switch and remain selected after refreshing. | Both themes worked and the selected theme persisted. | Pass |
| TC15 | Test keyboard accessibility | 1. Open PageNest. 2. Navigate through interactive controls using the Tab key. 3. Activate controls using the keyboard. 4. Open a modal and test keyboard focus and the Escape key. | Users should be able to navigate and activate controls using the keyboard. | Keyboard navigation, button activation, modal focus management and Escape key worked. | Pass |
| TC16 | Test responsive layouts and mobile spacing | 1. Open PageNest in Chrome DevTools. 2. Set the viewport to 360px. 3. Repeat at 768px and 1200px. 4. Check the Home, Explore and Reading List pages for overlapping elements, horizontal scrolling and sufficient spacing from screen edges. | All pages should adapt to different screen widths without layout issues. Content should have sufficient spacing on mobile screens. | Layouts and mobile spacing worked correctly at 360px, 768px and 1200px. | Pass |
| TC17 | Test favicon loading | 1. Open the deployed PageNest website. 2. Check the browser tab for the favicon. 3. Visit the Explore and Reading List pages. 4. Verify that the favicon appears on all three pages. | The PageNest favicon should load successfully on all three pages without a missing resource error. | Favicon appeared successfully on all three pages. | Pass |

## 3. Testing Summary

- **Total Test Cases:** 17
- **Passed:** 17
- **Failed:** 0
- **Testing Type:** Manual Testing

## 4. Conclusion

PageNest passed the documented manual test cases. Its main features, API error handling, reading progress, input validation, theme management, keyboard accessibility, favicon loading and responsive layouts worked as expected during testing.

Testing helped verify the core functionality, usability, accessibility and responsiveness of the application before final submission.