# Student Records Directory - JavaScript Homework

## Project Description
This is a simple front-end web application that displays a list of student records inside dynamic cards. It features a real-time search filter where users can look up students by their names.

The main focus of this project is demonstrating the use of modern JavaScript array manipulation methods, specifically **`Array.prototype.map()`** and **`Array.prototype.filter()`**, to dynamically update the User Interface (UI) based on input data.

---

## Core Concepts Explained

### 1. `Array.prototype.map()`
* **Purpose**: Used to transform the raw student JavaScript objects into HTML card structures.
* **How it works in this project**:
  In `mapandfilter.js`, the `displayStudents()` function loops through the list of student objects. `.map()` returns an array containing HTML string snippets for each card:
  ```javascript
  const studentCards = studentList.map(function(student) {
      return `<div class="card">...</div>`;
  });
  ```
  We then use `.join("")` to combine the array of HTML strings into a single large string and inject it into the `#studentContainer` inner HTML.

### 2. `Array.prototype.filter()`
* **Purpose**: Used to search and filter the array of students dynamically as the user types.
* **How it works in this project**:
  When a keyup event is triggered in the search input box (`filterStudents()`), the code reads the input value and filters the main list of students:
  ```javascript
  const filteredStudents = students.filter(function(student) {
      return student.name.toLowerCase().includes(searchText);
  });
  ```
  This creates a filtered array containing only the student objects whose name matches the query. This filtered list is then passed back to `displayStudents()` to refresh the screen.

---

## How to Run the Project

Follow these steps to run the application locally on your computer:

1. **Locate the project files**: Make sure the following files are in the same folder:
   * `index.html`
   * `styles.css`
   * `mapandfilter.js`
   * `README.md`
2. **Open index.html in a web browser**:
   * Double-click the `index.html` file in your system's file explorer.
   * *Or*, right-click `index.html`, select **Open with**, and choose your preferred browser (e.g., Google Chrome, Microsoft Edge, Firefox, Safari).
3. **Interact with the App**:
   * The page will initially load all students.
   * Type any student name (e.g., "Abhi", "Dino", "Vinay") into the search box to watch the list filter in real time.