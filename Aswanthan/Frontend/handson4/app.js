import { courses } from "./data.js";

/* ==================================================
   ES6 PRACTICE
================================================== */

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
    (sum, course) => sum + course.credits,
    0
);

console.log("Total Credits:", totalCredits);

/* ==================================================
   DOM Elements
================================================== */

const courseGrid = document.querySelector(".course-grid");
const loadingCourses = document.querySelector("#loading-courses");
const totalCreditsText = document.querySelector("#total-credits");
const searchInput = document.querySelector("#search-courses");
const sortButton = document.querySelector("#sort-btn");
const selectedCourse = document.querySelector("#selected-course");

let displayedCourses = [...courses];

// Notifications
const spinner = document.querySelector("#spinner");
const notificationList = document.querySelector("#notification-list");
const errorMessage = document.querySelector("#error-message");
const retryButton = document.querySelector("#retry-btn");

/* ==================================================
   Render Courses
================================================== */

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

    totalCreditsText.textContent = `Total Credits: ${total}`;
}

/* ==================================================
   Task 45
   Promise using .then()
================================================== */

function fetchUser(id) {

    return fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    )
    .then(response => response.json())
    .then(user => {
        console.log("User (.then):", user.name);
        return user;
    });

}

/* ==================================================
   Task 46
   async / await
================================================== */

async function fetchUserAsync(id) {

    try {

        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${id}`
        );

        const user = await response.json();

        console.log("User (async):", user.name);

        return user;

    }

    catch(error){

        console.error(error);

    }

}

/* ==================================================
   Task 47
   Simulate Network Delay
================================================== */

function fetchAllCourses(){

    return new Promise(resolve => {

        setTimeout(() => {

            resolve(courses);

        },1000);

    });

}
/* ==================================================
   Task 50
   Reusable Fetch Function
================================================== */

async function apiFetch(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Error ${response.status}: Unable to fetch data`);
    }

    return await response.json();

}
/* ==================================================
   Task 51 & 52
   Notifications
================================================== */

async function loadNotifications() {

    spinner.style.display = "block";
    errorMessage.textContent = "";
    retryButton.style.display = "none";
    notificationList.innerHTML = "";

    try {

        const posts = await apiFetch(
            "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        spinner.style.display = "none";

        posts.forEach(post => {

            const card = document.createElement("div");

            card.className = "notification-card";

            card.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            `;

            notificationList.appendChild(card);

        });

    } catch (error) {

        spinner.style.display = "none";

        errorMessage.textContent =
            "Unable to load notifications.";

        retryButton.style.display = "block";

    }

}
/* ==================================================
   Task 48
   Loading Courses
================================================== */

async function loadCourses(){

    loadingCourses.style.display="block";

    const data = await fetchAllCourses();

    renderCourses(data);

    loadingCourses.style.display="none";

}

loadCourses();

/* ==================================================
   Task 58
   Axios Request Interceptor
================================================== */

axios.interceptors.request.use(config => {

    console.log("API call started:", config.url);

    return config;

});

/* ==================================================
   Task 56
   Axios Fetch Function
================================================== */

async function axiosFetch(url) {

    const response = await axios.get(url);

    return response.data;

}

/* ==================================================
   Task 57
   Axios with Params
================================================== */

async function loadAxiosPosts() {

    try {

        const posts = await axios.get(
            "https://jsonplaceholder.typicode.com/posts",
            {
                params: {
                    userId: 1
                }
            }
        );

        console.log("Axios Posts:", posts.data);

    }

    catch (error) {

        console.error("Axios Error:", error);

    }

}

loadAxiosPosts();

/* ==================================================
   Task 59
   Fetch vs Axios

   1. Fetch requires response.json()
      Axios automatically parses JSON.

   2. Fetch does not throw errors for HTTP 404/500.
      Axios throws errors automatically.

   3. Fetch is built into browsers.
      Axios is an external library with interceptors,
      timeout support, and easier configuration.
================================================== */

loadNotifications();

retryButton.addEventListener("click", () => {

    loadNotifications();

});

/* ==================================================
   Task 49
   Promise.all()
================================================== */

Promise.all([

    fetchUserAsync(1),

    fetchUserAsync(2)

])

.then(users=>{

    console.log(

        "Promise.all Users:",

        users.map(user=>user.name)

    );

});

/* ==================================================
   Search
================================================== */

searchInput.addEventListener("input",()=>{

    const text=searchInput.value.toLowerCase();

    displayedCourses=courses.filter(course=>

        course.name.toLowerCase().includes(text)

    );

    renderCourses(displayedCourses);

});

/* ==================================================
   Sort
================================================== */

sortButton.addEventListener("click",()=>{

    displayedCourses.sort(

        (a,b)=>b.credits-a.credits

    );

    renderCourses(displayedCourses);

});

/* ==================================================
   Event Delegation
================================================== */

courseGrid.addEventListener("click",(event)=>{

    const card=event.target.closest(".course-card");

    if(!card) return;

    const id=Number(card.dataset.id);

    const course=courses.find(c=>c.id===id);

    selectedCourse.innerHTML=`

        <h3>Selected Course</h3>

        <p><strong>Name:</strong> ${course.name}</p>

        <p><strong>Grade:</strong> ${course.grade}</p>

    `;

});