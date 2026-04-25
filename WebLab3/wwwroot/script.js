let userData = null;

async function checkAuth() {
    try {
        const response = await fetch('/user-info');
        if (response.ok) {
            userData = await response.json();
            document.getElementById('status').innerText = `Welcome back, ${userData.name}!`;
            document.getElementById('guest-actions').style.display = 'none';
            document.getElementById('user-actions').style.display = 'block';
            
            // Extract User ID and Username
            const subClaim = userData.claims.find(c => c.type === 'sub' || c.type.includes('nameidentifier'));
            document.getElementById('user-id').innerText = subClaim ? subClaim.value : 'N/A';
            document.getElementById('user-name').innerText = userData.name;
        } else {
            document.getElementById('status').innerText = 'Please login with your account.';
            document.getElementById('guest-actions').style.display = 'block';
            document.getElementById('user-actions').style.display = 'none';
        }
    } catch (error) {
        console.error('Auth check failed:', error);
        document.getElementById('status').innerText = 'Connection error.';
    }
}

function toggleInfo() {
    const box = document.getElementById('info-box');
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
}

// Initial check
document.addEventListener('DOMContentLoaded', checkAuth);
