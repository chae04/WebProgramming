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

window.onload = async function() {
    const dummyData = {
        title: '테스트 글제목1',
        content: '테스트 글내용1',
        writer: '테스트 작성자1'
    }

    postBoard(dummyData);
}