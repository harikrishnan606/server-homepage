// Services Configuration (Edit this JSON to change buttons)
const servicesConfig = [
    {
        id: "btn-hermes-agent",
        name: "Hermes Agent",
        port: 9119,
        icon: "fa-robot",
        path: ""
    },
    {
        id: "btn-hermes-webui",
        name: "Hermes Web UI",
        port: 8787,
        icon: "fa-window-maximize",
        path: ""
    },
    {
        id: "btn-librechat",
        name: "LibreChat",
        port: 3080,
        icon: "fa-comments",
        path: ""
    },
    {
        id: "btn-vscode-server",
        name: "VS Code Server",
        port: 8080,
        icon: "fa-code",
        path: ""
    },
    {
        id: "btn-librechat-admin",
        name: "LibreChat Admin",
        port: 3000,
        icon: "fa-user-shield",
        path: ""
    }
];

function updateDateTime() {
    const now = new Date();

    // Update Time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'

    // Add leading zeros
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds} ${ampm}`;

    // Update Date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);
}

// Update immediately and then every second
updateDateTime();
setInterval(updateDateTime, 1000);

// Render services and handle hostname resolution
document.addEventListener('DOMContentLoaded', () => {
    const currentHost = window.location.hostname || 'localhost';
    const grid = document.querySelector('.services-grid');

    if (grid) {
        grid.innerHTML = ''; // Clear existing content if any

        servicesConfig.forEach(service => {
            const url = `http://${currentHost}:${service.port}${service.path}`;

            const a = document.createElement('a');
            a.href = url;
            a.target = "_blank";
            a.className = "service-card";
            a.id = service.id;

            a.innerHTML = `
                <div class="card-icon"><i class="fa-solid ${service.icon}"></i></div>
                <div class="card-content">
                    <h2>${service.name}</h2>
                    <p>Port ${service.port}</p>
                </div>
            `;

            grid.appendChild(a);
        });
    }
});
