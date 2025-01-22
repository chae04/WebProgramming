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
    let arr = [];
    const pageNumBar = document.getElementById('pageNumBar');

    for (var i = 0; i < data.length; i++) {
        boardList = ''; // 초기화
        boardList += '<tr>';
        boardList += `<td class="boardId">${data[i].boardId}</td>`;
        boardList += `<td id="titleText"><a href="./boardDetail.html?id=${data[i].boardId}">${data[i].title}</a></td>`;
        boardList += `<td class="writer">${data[i].writer}</td>`;
        boardList += `<td class="regDate">${data[i].regDate}</td>`;
        boardList += `<td class="views">${data[i].views}</td>`
        boardList += `</tr>`;
        arr[i] = boardList;     // 배열에 추가

        // 페이지 이동 바 생성
        if (i%10 == 0) {
            pageNumBar.innerHTML += `<button class="pageNum">${i/10 + 1}</button>`
        }
    }

    // 화면에 목록 출력
    const listTable = document.getElementById('listTable');
    for (var i = 0; i < data.length; i++) {
        listTable.innerHTML += arr[i];
    }

}