const API_URL = "http://localhost:8080/board";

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
    const data = {
        title: '수정된 제목',
        content: '수정된 내용'
    }
    updateBoard(1, data);
}