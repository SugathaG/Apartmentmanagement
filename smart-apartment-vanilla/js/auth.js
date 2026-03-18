document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const role = document.getElementById('role').value;
    const email = document.getElementById('email').value;

    // Simulate login and store user role
    localStorage.setItem('userRole', role);
    localStorage.setItem('userEmail', email);

    // Redirect based on role
    if (role === 'admin') {
        window.location.href = 'admin.html';
    } else if (role === 'resident') {
        window.location.href = 'resident.html';
    } else if (role === 'security') {
        window.location.href = 'security.html';
    }
});
