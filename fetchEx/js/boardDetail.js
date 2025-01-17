window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const boardNum = params.get('id');
    const editBtn = document.getElementById('editBtn');
    let dataId;

    fetch(`https://jsonplaceholder.typicode.com/posts/${boardNum}`)
    .then((response) => response.json())
    .then((data) => {

        dataId = data.id;

        const title = document.getElementById('boardTitle');
        title.innerHTML += data.title;

        const body = document.getElementById('boardBody');
        body.innerHTML += data.body;
        
        const id = document.getElementById('boardId');
        id.innerHTML += data.id;

        const userId = document.getElementById('boardUserId');
        userId.innerHTML += data.userId;

    });

    editBtn.addEventListener('click', function(e) {
        e.preventDefault();

        window.location.href = `./boardEdit.html?id=${data[i].id}`;
    })
}