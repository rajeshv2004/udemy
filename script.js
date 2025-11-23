function getImage(title) {
    const t = title.toLowerCase();

    if (t.includes("html") || t.includes("css"))
        return "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg";

    if (t.includes("javascript"))
        return "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg";

    if (t.includes("python"))
        return "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg";

    if (t.includes("react"))
        return "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg";

    return "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg";
}

const courses = [
    { title: "HTML & CSS for Beginners", teacher: "Arun Kumar", price: "₹399" },
    { title: "JavaScript Mastery 2025", teacher: "Divya Patel", price: "₹499" },
    { title: "Python Bootcamp Full Course", teacher: "Sachin Rao", price: "₹599" },
    { title: "React Frontend Crash Course", teacher: "Meera D", price: "₹699" }
];

function loadCourses() {
    const box = document.getElementById("course-box");

    courses.forEach(course => {
        box.innerHTML += `
            <div class="course-card">
                <img src="${getImage(course.title)}">
                <div class="course-info">
                    <h3>${course.title}</h3>
                    <p>${course.teacher}</p>
                    <div class="price">${course.price}</div>
                </div>
            </div>
        `;
    });
}

loadCourses();
