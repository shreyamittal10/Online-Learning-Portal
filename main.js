var course = [{
    "id": 0,
    "title": "",
    "price": "",
    "description": "",
    "instructor": "Emily Johnson",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1665px-No-Image-Placeholder.svg.png"
}, {
    "id": 1,
    "title": "JavaScript Basics",
    "price": 1500,
    "description": "Learn the fundamentals of JavaScript, including syntax, variables, functions, and control structures.",
    "instructor": "Sarah Williams",
    "image": "https://img.freepik.com/free-photo/it-specialist-writing-html-script-binary-code-database-security_482257-92458.jpg?ga=GA1.1.1103041958.1729237873"
}, {
    "id": 2,
    "title": "Modern Literature Survey",
    "price": 1800,
    "description": "Explore significant works of modern literature and their impact on society and culture.",
    "instructor": "Sarah Williams",
    "image": "https://img.freepik.com/free-photo/young-woman-model-sitting-reading-book_114579-66810.jpg?ga=GA1.1.1103041958.1729237873&semt=ais_hybrid"
}, {
    "id": 3,
    "title": "Introduction to Sociology",
    "price": 1700,
    "description": "Study the development, structure, and functioning of human society and social behavior.",
    "instructor": "Robert Brown",
    "image": "https://img.freepik.com/free-photo/team-meeting-startups_23-2148898713.jpg?ga=GA1.1.1103041958.1729237873&semt=ais_hybrid"
}, {
    "id": 4,
    "title": "Basic Business Principles",
    "price": 2500,
    "description": "Learn the basic principles of business management, including marketing, finance, and operations.",
    "instructor": "James Wilson",
    "image": "https://img.freepik.com/premium-photo/group-people-sitting-around-table-with-laptops-charts-wall_1295366-128402.jpg?ga=GA1.1.1103041958.1729237873"
}, {
    "id": 5,
    "title": "JavaScript: The Advanced Concepts",
    "price": 2000,
    "description": "Dive deeper into JavaScript with advanced concepts, closures, and asynchronous programming.",
    "instructor": "Michael Carter",
    "image": "https://img.freepik.com/premium-photo/midsection-woman-using-digital-tablet-while-sitting-table_1048944-3952943.jpg?ga=GA1.1.1103041958.1729237873"
}, {
    "id": 6,
    "title": "Contemporary Literature: Voices and Perspectives",
    "price": 2200,
    "description": "A deeper exploration of contemporary literature, focusing on diverse authors and themes.",
    "instructor": "David Anderson",
    "image": "https://img.freepik.com/free-photo/girl-sitting-table-with-notebooks-writing_23-2147657363.jpg?ga=GA1.1.1103041958.1729237873&semt=ais_hybrid"
}, {
    "id": 7,
    "title": "Sociology: Understanding and Changing the Social World",
    "price": 2000,
    "description": "A comprehensive look at sociological theories and their applications in real-world issues.",
    "instructor": "Laura Martinez",
    "image": "https://img.freepik.com/free-photo/kids-being-part-sunday-school_23-2149582857.jpg?ga=GA1.1.1103041958.1729237873&semt=ais_hybrid"
}, {
    "id": 8,
    "title": "Business Management Essentials",
    "price": 3200,
    "description": "An intensive course that covers advanced business management principles and strategies.",
    "instructor": "Jessica Lee",
    "image": "https://img.freepik.com/premium-photo/business-meeting-team-reviewing-new-digital-website-design-planning_1295366-125735.jpg?ga=GA1.1.1103041958.1729237873"
}];

for (var i = 1; i < course.length; i++) {
    document.getElementById("select1").innerHTML += `
    <option value="${i}">${course[i].title}</option>
    `;
    document.getElementById("select2").innerHTML += `
    <option value="${i}">${course[i].title}</option>
    `;
}

function item1(a) {
    var select2 = document.getElementById("select2").value;
    if (a != select2) {
        document.getElementById("img1").src = course[a].image;
        document.getElementById("price1").innerHTML = "Rs. " + course[a].price;
        document.getElementById("desc1").innerHTML = course[a].description;
        document.getElementById("instructor1").innerHTML = course[a].instructor;
    } else {
        document.getElementById("select1").selectedIndex = 0;
        document.getElementById("img1").src = course[0].image;
        document.getElementById("price1").innerHTML = "";
        document.getElementById("desc1").innerHTML = "";
        document.getElementById("instructor1").innerHTML = "";
    }
}

function item2(a) {
    var select1 = document.getElementById("select1").value;
    if (a != select1) {
        document.getElementById("img2").src = course[a].image;
        document.getElementById("price2").innerHTML = "Rs. " + course[a].price;
        document.getElementById("desc2").innerHTML = course[a].description;
        document.getElementById("instructor2").innerHTML = course[a].instructor;
    } else {
        document.getElementById("select2").selectedIndex = 0;
        document.getElementById("img2").src = course[0].image;
        document.getElementById("price2").innerHTML = "";
        document.getElementById("desc2").innerHTML = "";
        document.getElementById("instructor2").innerHTML = "";
    }
}
