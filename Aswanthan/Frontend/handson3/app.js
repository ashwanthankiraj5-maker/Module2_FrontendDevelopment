import { courses } from "./data.js";

// Copy of course array
let displayedCourses = [...courses];

// ==========================
// ES6 Features
// ==========================

// Destructuring
courses.forEach(course => {
    const { name, credits } = course;
    console.log(`${name} - ${credits} credits`);
});

// map()
const formattedCourses = courses.map(
    course => `${course.code} — ${course.name} (${course.credits} credits)`
);

console.log("Formatted Courses:");
console.log(formattedCourses);

// filter()
const filteredCourses = courses.filter(course => course.credits >= 4);

console.log("Courses with credits >= 4:");
console.log(filteredCourses);
console.log("Count:", filteredCourses.length);

// reduce()
const totalCredits = courses.reduce(
    (total, course) => total + course.credits,
    0
);

console.log("Total Credits:", totalCredits);

// ==========================
// DOM Elements
// ==========================

const courseGrid = document.querySelector(".course-grid");
const totalCreditsText = document.querySelector("#total-credits");
const searchInput = document.querySelector("#search-courses");
const sortButton = document.querySelector("#sort-btn");
const selectedCourse = document.querySelector("#selected-course");

// ==========================
// Render Courses
// ==========================

function renderCourses(courseList) {

    courseGrid.innerHTML = "";

    courseList.forEach(course => {

        const article = document.createElement("article");

        article.className = "course-card";

        article.dataset.id = course.id;

        article.innerHTML = `
            <h3>${course.name}</h3>
            <p><strong>Code:</strong> ${course.code}</p>
            <p><strong>Credits:</strong> ${course.credits}</p>
            <span>Grade: ${course.grade}</span>
        `;

        courseGrid.appendChild(article);

    });

    const total = courseList.reduce(
        (sum, course) => sum + course.credits,
        0
    );

    totalCreditsText.textContent =
        `Total Credits: ${total}`;
}

// ==========================
// Initial Render
// ==========================

renderCourses(displayedCourses);

// ==========================
// Search
// ==========================

searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase();

    displayedCourses = courses.filter(course =>
        course.name.toLowerCase().includes(searchText)
    );

    renderCourses(displayedCourses);

});

// ==========================
// Sort by Credits
// ==========================

sortButton.addEventListener("click", () => {

    displayedCourses.sort(
        (a, b) => b.credits - a.credits
    );

    renderCourses(displayedCourses);

});

// ==========================
// Event Delegation
// ==========================

courseGrid.addEventListener("click", function (event) {

    const card = event.target.closest(".course-card");

    if (!card) return;

    const id = Number(card.dataset.id);

    const course = courses.find(c => c.id === id);

    selectedCourse.innerHTML = `
        <h3>Selected Course</h3>
        <p><strong>Name:</strong> ${course.name}</p>
        <p><strong>Grade:</strong> ${course.grade}</p>
    `;

});