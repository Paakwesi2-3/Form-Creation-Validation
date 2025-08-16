// 1) Define async function
async function fetchUserData() {
    // 2) API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    // 3) Data container
    const dataContainer = document.getElementById('api-data');

    try {
        // 4) Fetch + parse JSON
        const response = await fetch(apiUrl);
        const users = await response.json();

        // 5) Clear "Loading..." text
        dataContainer.innerHTML = '';

        // 6) Build list and append
        const userList = document.createElement('ul');
        users.forEach(user => {
            const li = document.createElement('li');
            li.textContent = user.name;
            userList.appendChild(li);
        });
        dataContainer.appendChild(userList);

    } catch (err) {
        // 7) Error handling
        dataContainer.innerHTML = 'Failed to load user data.';
        console.error('Fetch error:', err);
    }
}

// 8) Run after DOM is ready
document.addEventListener('DOMContentLoaded', fetchUserData);
