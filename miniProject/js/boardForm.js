const API_URL = "http://localhost:8080/board";

//게시물 등록 함수
const postBoard = (requestData) => {
    fetch(`${API_URL}/new`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestData),
    })
      .then((response) => response.json())
      .catch((error) => {
        console.error("게시물 등록 Error: ", error);
        alert("게시물 등록 중 오류가 발생했습니다.");
    });
};

//게시물 상세 조회 함수
const getBoardDtl = async (boardId) => {
    return fetch(`${API_URL}/${boardId}`)
      .then((response) => response.json())
      .catch((error) => {
        console.error("게시물 상세 조회 Error: ", error);
        alert("게시물 상세 조회 중 요류가 발생했습니다.");
    });
};

window.onload = async function() {
    
    // 등록버튼 클릭
    regBtn.addEventListener('click', function(e) {
        e.preventDefault();

        const newData = {
            title: document.getElementById('title').value,
            content: document.getElementById('content').value,
            writer: document.getElementById('writer').value
        }

        postBoard(newData);
        window.location.href = `./boardList.html`;
    })
}