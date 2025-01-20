const API_URL = "http://localhost:8080/board";
const params = new URLSearchParams(window.location.search);
const boardNum = params.get('id');

//게시물 상세 조회 함수
const getBoardDtl = async (boardId) => {
    return fetch(`${API_URL}/${boardId}`)
      .then((response) => response.json())
      .catch((error) => {
        console.error("게시물 상세 조회 Error: ", error);
        alert("게시물 상세 조회 중 요류가 발생했습니다.");
    });
};

//게시물 수정 함수
const updateBoard = (boardId, requestData) => {
    fetch(`${API_URL}/${boardId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestData),
    })
      .then((response) => response.json())
      .catch((error) => {
        console.error("게시물 수정 Error: ", error);
        alert("게시물 수정 중 오류가 발생했습니다.");
    });
};

window.onload = async function() {
    const data = await getBoardDtl(boardNum);
    console.log(data);

    const title = document.getElementById('title');
    title.value = data.title;

    const content = document.getElementById('content');
    content.value = data.content;
    
    const boardId = document.getElementById('boardId');
    boardId.innerHTML += data.boardId;

    const writer = document.getElementById('writer');
    writer.innerHTML += data.writer;

    // 저장버튼 클릭
    saveBtn.addEventListener('click', function(e) {
        e.preventDefault();

        const updateData = {
            title: document.getElementById('title').value,
            content: document.getElementById('content').value
        }
        
        console.log(updateData);

        updateBoard(boardNum, updateData);
        window.location.href = `./boardDetail.html?id=${data.boardId}`;
    })
}