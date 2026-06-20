const apiURL = "http://localhost:5000/projects";

fetch(apiURL)
.then(res => res.json())
.then(data => {

    const container =
    document.getElementById("project-container");

    data.forEach(project => {

        container.innerHTML += `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.github}">
            GitHub
            </a>
        </div>
        `;
    });
})
.catch(err => console.log(err));