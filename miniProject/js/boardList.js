const API_URL = "http://localhost:8080/board";

//게시물 목록 조회 함수
const getBorads = async () => {
    return fetch(API_URL)
        .then((response) => response.json())
        .catch((error) => {
        console.error("게시물 조회 Error: ", error);
        alert("게시물 조회 중 오류가 발생했습니다.");
    });
};

window.onload = async function() {
    const data = await getBorads();
    console.log(data);
    let boardList = '';

    for (var i = 0; i < data.length; i++) {
        boardList += '<tr>';
        boardList += `<td class="boardId">${data[i].boardId}</td>`;
        boardList += `<td><a href="./boardDetail.html?id=${data[i].boardId}">${data[i].title}</a></td>`;
        boardList += `<td class="writer">${data[i].writer}</td>`;
        boardList += `<td class="regDate">${data[i].regDate}</td>`;
        boardList += `<td class="views">${data[i].views}</td>`
        boardList += `</tr>`;
    }

    const listTable = document.getElementById('listTable');
    listTable.innerHTML += boardList;
}