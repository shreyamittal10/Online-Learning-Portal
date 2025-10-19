// Chat Bot
const courses = {
    popular: [
        "JavaScript for Beginners",
        "Introduction to Public Health",
        "Modern Literature and Criticism",
        "Fundamentals of Biochemistry",
        "Introduction to Sociology",
        "Business and Management"
    ],
    suggestions: {
        "web design": [
            "Web Design Essentials",
            "Responsive Web Design Basics"
        ],
        "graphic design": [
            "Graphic Design 101",
            "Introduction to Adobe Photoshop"
        ],
        "video editing": [
            "Video Editing for Beginners",
            "Advanced Video Editing Techniques"
        ],
        "online marketing": [
            "Digital Marketing Fundamentals",
            "SEO Strategies for Beginners"
        ]
    }
};

function suggestCourses(query) {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes("popular courses")) {
        return { type: "popular", courses: courses.popular };
    }

    for (const topic in courses.suggestions) {
        if (lowerQuery.includes(topic)) {
            return { type: "suggestion", courses: courses.suggestions[topic] };
        }
    }

    return { type: "none", courses: [] };
}

document.getElementById('toggle-button').addEventListener('click', function() {
    const chatContainer = document.getElementById('chat-container');
    chatContainer.style.display = chatContainer.style.display === 'none' ? 'block' : 'none';
});

document.getElementById('close-button').addEventListener('click', function() {
    document.getElementById('chat-container').style.display = 'none';
});

document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const userMessage = this.value;
        const userMessageDiv = document.createElement('div');
        userMessageDiv.className = 'message user-message';
        userMessageDiv.textContent = userMessage;
        document.getElementById('messages').appendChild(userMessageDiv);
        this.value = '';

        const result = suggestCourses(userMessage);
        const botMessageDiv = document.createElement('div');
        botMessageDiv.className = 'message bot-message';

        if (result.type === "popular") {
            botMessageDiv.textContent = "Bot: Here are some popular courses:";
            result.courses.forEach(course => {
                const courseDiv = document.createElement('div');
                courseDiv.textContent = `- ${course}`;
                botMessageDiv.appendChild(courseDiv);
            });
        } else if (result.type === "suggestion") {
            botMessageDiv.textContent = `Bot: Here are some courses for ${userMessage}:`;
            result.courses.forEach(course => {
                const courseDiv = document.createElement('div');
                courseDiv.textContent = `- ${course}`;
                botMessageDiv.appendChild(courseDiv);
            });
        } else {
            botMessageDiv.textContent = "Bot: Sorry, I couldn't find any courses related to that.";
        }

        document.getElementById('messages').appendChild(botMessageDiv);
        document.getElementById('chatbox').scrollTop = document.getElementById('chatbox').scrollHeight; // Scroll to bottom
    }
});




//Comparison between courses
var course = [{
    "id": 0,
    "title": "",
    "price": "",
    "description": "",
    "instructor": "",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1665px-No-Image-Placeholder.svg.png"
}, {
    "id": 1,
    "title": "JavaScript Basics",
    "price": 1500,
    "description": "Learn the fundamentals of JavaScript, including syntax, variables, functions, and control structures.",
    "instructor": "Emily Johnson",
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

