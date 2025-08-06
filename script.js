const API_URL = 'https://core-api-0zaj.onrender.com/api/v1/projects/';

const projectListDiv = document.getElementById('project-list');
const projectForm = document.getElementById('project-form');
const projectIdInput = document.getElementById('project-id');
const projectTitleInput = document.getElementById('project-title');
const projectDescriptionInput = document.getElementById('project-description');
const projectTechnologyInput = document.getElementById('project-technology');
const cancelEditBtn = document.getElementById('cancel-edit-btn');

// Función para obtener y mostrar todos los proyectos
async function fetchProjects() {
    projectListDiv.innerHTML = 'Cargando proyectos...';
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Error al obtener los proyectos');
        }
        const projects = await response.json();
        displayProjects(projects);
    } catch (error) {
        projectListDiv.innerHTML = `Error: ${error.message}`;
        console.error('Error:', error);
    }
}

// Función para renderizar los proyectos en el DOM
function displayProjects(projects) {
    projectListDiv.innerHTML = '';
    if (projects.length === 0) {
        projectListDiv.innerHTML = 'No hay proyectos aún.';
        return;
    }
    projects.forEach(project => {
        const projectDiv = document.createElement('div');
        projectDiv.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <small>Tecnología: ${project.technology}</small>
            <div class="project-actions">
                <button onclick="editProject(${project.id})">Editar</button>
                <button onclick="deleteProject(${project.id})">Eliminar</button>
            </div>
        `;
        projectListDiv.appendChild(projectDiv);
    });
}

// Manejar el envío del formulario para crear o actualizar un proyecto
projectForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = projectIdInput.value;
    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}${id}/` : API_URL;

    const data = {
        title: projectTitleInput.value,
        description: projectDescriptionInput.value,
        technology: projectTechnologyInput.value
    };

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error(`Error al ${id ? 'actualizar' : 'crear'} el proyecto`);
        }

        // Limpiar formulario y recargar proyectos
        resetForm();
        fetchProjects();
    } catch (error) {
        console.error('Error:', error);
        alert(`Hubo un error: ${error.message}`);
    }
});

// Rellenar el formulario para editar
async function editProject(id) {
    try {
        const response = await fetch(`${API_URL}${id}/`);
        if (!response.ok) {
            throw new Error('Proyecto no encontrado');
        }
        const project = await response.json();
        projectIdInput.value = project.id;
        projectTitleInput.value = project.title;
        projectDescriptionInput.value = project.description;
        projectTechnologyInput.value = project.technology;

        projectForm.querySelector('button[type="submit"]').innerText = 'Actualizar Proyecto';
        cancelEditBtn.style.display = 'inline-block';
    } catch (error) {
        console.error('Error:', error);
        alert(`Hubo un error: ${error.message}`);
    }
}

// Eliminar un proyecto
async function deleteProject(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este proyecto?')) {
        try {
            const response = await fetch(`${API_URL}${id}/`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Error al eliminar el proyecto');
            }

            fetchProjects();
        } catch (error) {
            console.error('Error:', error);
            alert(`Hubo un error: ${error.message}`);
        }
    }
}

// Limpiar el formulario
function resetForm() {
    projectForm.reset();
    projectIdInput.value = '';
    projectForm.querySelector('button[type="submit"]').innerText = 'Guardar Proyecto';
    cancelEditBtn.style.display = 'none';
}

// Cancelar la edición
cancelEditBtn.addEventListener('click', resetForm);

// Cargar los proyectos al iniciar la página
document.addEventListener('DOMContentLoaded', fetchProjects);
