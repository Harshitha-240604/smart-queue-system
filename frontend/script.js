async function generateToken() {

    const response = await fetch('http://localhost:5000/generate-token', {
        method: 'POST'
    });

    const data = await response.json();

    document.getElementById('token').innerHTML =
        `Your Token: ${data.token}`;

    loadCurrentToken();
}

async function loadCurrentToken() {

    const response = await fetch('http://localhost:5000/current-token');

    const data = await response.json();

    document.getElementById('current').innerHTML =
        `Current Token: ${data.currentToken}
         | Pending: ${data.pending}`;
}

async function nextToken() {

    await fetch('http://localhost:5000/next-token', {
        method: 'POST'
    });

    loadCurrentToken();
}

async function resetQueue() {

    await fetch('http://localhost:5000/reset', {
        method: 'POST'
    });

    loadCurrentToken();
}

loadCurrentToken();