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

// Hostname resolution for links
// This dynamically updates the links to point to the current hostname
// rather than localhost, which is useful when accessing the VPS remotely.
document.addEventListener('DOMContentLoaded', () => {
    const currentHost = window.location.hostname || 'localhost';
    
    const links = document.querySelectorAll('.service-card');
    links.forEach(link => {
        const url = new URL(link.href);
        // Replace localhost with the actual hostname of the VPS
        if(url.hostname === 'localhost') {
             url.hostname = currentHost;
             link.href = url.toString();
        }
    });
});
