const API_URL = "http://localhost:8080/board";

//게시물 상세 조회 함수
const getBoardDtl = async (boardId) => {
    return fetch(`${API_URL}/${boardId}`)
      .then((response) => response.json())
      .catch((error) => {
        console.error("게시물 상세 조회 Error: ", error);
        alert("게시물 상세 조회 중 요류가 발생했습니다.");
    });
};

//게시물 삭제 함수
const deleteBoard = (boardId) => {
    fetch(`${API_URL}/${boardId}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .catch((error) => {
        console.error("게시물 삭제 Error: ", error);
        alert("게시물 삭제 중 오류가 발생했습니다.");
    });
};

window.onload = async function() {
    const data = await getBoardDtl(2);
    console.log(data);

    deleteBoard(2);
}