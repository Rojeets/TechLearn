// Mobile menu toggle
document.getElementById('mobile-menu-btn').addEventListener('click', function () {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
});

// Close mobile menu when clicking outside
document.addEventListener('click', function (event) {
    const menu = document.getElementById('mobile-menu');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (!menu.contains(event.target) && !menuBtn.contains(event.target)) {
        menu.classList.add('hidden');
    }
});

// Live search & filter
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const levelFilter = document.getElementById('levelFilter');
const courseGrid = document.getElementById('courseGrid');
const courses = courseGrid.getElementsByClassName('course-card');

function filterCourses() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value.toLowerCase();
    const selectedLevel = levelFilter.value.toLowerCase();

    Array.from(courses).forEach(course => {
        const title = course.getAttribute('data-title').toLowerCase();
        const category = course.getAttribute('data-category').toLowerCase();
        const level = course.getAttribute('data-level').toLowerCase();

        if (
            title.includes(searchText) &&
            (selectedCategory === '' || category === selectedCategory) &&
            (selectedLevel === '' || level === selectedLevel)
        ) {
            course.style.display = '';
        } else {
            course.style.display = 'none';
        }
    });
}

searchInput.addEventListener('input', filterCourses);
categoryFilter.addEventListener('change', filterCourses);
levelFilter.addEventListener('change', filterCourses);

// Navigation routing
