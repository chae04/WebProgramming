window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const boardNum = params.get('id');

    fetch(`https://jsonplaceholder.typicode.com/posts/${boardNum}`)
    .then((response) => response.json())
    .then((data) => {
        const title = document.getElementById('boardTitle');
        title.value = data.title;

        const body = document.getElementById('boardBody');
        body.value = data.body;
        
        const id = document.getElementById('boardId');
        id.innerHTML += data.id;

        const userId = document.getElementById('boardUserId');
        userId.innerHTML += data.userId;

    });
}