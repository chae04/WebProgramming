window.onload = function() {
    fetch('https://jsonplaceholder.typicode.com/posts', {method: 'GET'})
    .then((response) => response.json())
    .then((data) => {
        let boardListHtml = '';

        for (var i = 0; i < data.length; i++) {
            boardListHtml += `<tr>`;
            boardListHtml += `<td>${data[i].id}</td>`;
            boardListHtml += `<td><a href="./boardDetail.html?id=${data[i].id}">${data[i].title}</a></td>`;
            boardListHtml += `<td>${data[i].userId}</td>`;
            boardListHtml += `</tr>`;
        }

        const boardTable = document.getElementById('boardTable');
        boardTable.innerHTML += boardListHtml;
    });
}