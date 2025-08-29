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

function navigateTo(page) {
    const routes = {
        home: '/',
        courses: '/templets/course.html',
        workshops: '/templets/Workshoppage.html',
        resources: '/templets/Resource.html',
        blog: '/templets/blog.html',
        community: '/templets/community.html',
        login: '/templets/login.html',
        contact: '/templets/Contact-us.html',
        about: '/templets/About-us.html',
        Full_Stack_Web_Development: 'courses/web.html',
        python_programming_mastery: 'courses/python.html',
        aws_cloud_practitioner: 'courses/aws.html'
    };

    const key = page.toLowerCase(); // normalize to lowercase if needed
    const target = routes[page]; // or use routes[key] if normalized
    if (target) {
        window.location.href = target;
    } else {
        console.error(`No route defined for "${page}"`);
    }gith
}



function sourcenav(page) {
    const routes = {
        home: '/',
        courses: '../course.html',
        workshops: '../Workshoppage.html',
        resources: '../Resource.html',
        blog: '../blog.html',
        community: '../community.html',
        login: '../login.html',
        contact: '../Contact-us.html',
        about: '../About-us.html',
        Full_Stack_Web_Development: '../courses/web.html',
        python_programming_mastery: '../courses/python.html'
    };

    const key = page.toLowerCase(); // normalize to lowercase if needed
    const target = routes[page]; // or use routes[key] if normalized
    if (target) {
        window.location.href = target;
    } else {
        console.error(`No route defined for "${page}"`);
    }
}


