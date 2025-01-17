window.onload = function() {
    const regBtn = document.getElementById('regBtn');
    regBtn.addEventListener('click', function(e) {
        e.preventDefault(); // 기존 기능 제거

        const bTitle = document.getElementById('title');
        const bBody = document.getElementById('body');
        const bUserId = document.getElementById('userId');

        const regData = {
            title: bTitle.value,
            body: bBody.value,
            userId: bUserId.value
        }

        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify({regData}),
            headers: {
              'Content-type': 'application/json; charset=UTF-8',
            },
          })
            .then((response) => response.json())
            .then((json) => {
                alert('글 등록에 성공했습니다.');
                window.location.href = 'index.html';
            });
    })
}