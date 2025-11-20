const courses = [
    {
        title: "Web Development",
        description: "Learn HTML, CSS, and JavaScript to build modern websites."
    },
    {
        title: "IT Support",
        description: "Understand troubleshooting, networks, and basic IT administration."
    },
    {
        title: "Graphic Design",
        description: "Master Adobe Photoshop, Illustrator, and design principles."
    },
    {
        title: "Digital Marketing",
        description: "Explore SEO, social media marketing, and analytics."
    },
    {
        title: "Ethical Hacking",
        description: "Learn cybersecurity basics and ethical hacking techniques."
    }
];

// Elements
const coursesContainer = document.querySelector('.courses');
const courseDetail = document.getElementById('course-detail');
const courseTitle = document.getElementById('course-title');
const courseDescription = document.getElementById('course-description');
const backBtn = document.getElementById('back-btn');
const completeBtn = document.getElementById('complete-btn');

// Load courses dynamically
courses.forEach((course, index) => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `<h3>${course.title}</h3>`;
    card.addEventListener('click', () => showCourseDetail(index));
    coursesContainer.appendChild(card);
});

let currentCourseIndex = null;

function showCourseDetail(index) {
    currentCourseIndex = index;
    const course = courses[index];
    courseTitle.textContent = course.title;
    courseDescription.textContent = course.description;
    courseDetail.classList.remove('hidden');
    document.getElementById('course-list').classList.add('hidden');
}

backBtn.addEventListener('click', () => {
    courseDetail.classList.add('hidden');
    document.getElementById('course-list').classList.remove('hidden');
});

completeBtn.addEventListener('click', () => {
    alert(`${courses[currentCourseIndex].title} marked as completed!`);
});
