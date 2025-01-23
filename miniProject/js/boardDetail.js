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
  const data = await getBoardDtl(boardNum);

  // 게시물 출력
  const title = document.getElementById('title');
  title.innerHTML += data.title;
  
  const writer = document.getElementById('writer');
  writer.innerHTML += data.writer;

  const views = document.getElementById('views');
  views.innerHTML += data.views;

  const regDate = document.getElementById('regDate');
  regDate.innerHTML += data.regDate;

  const modDate = document.getElementById('modDate');
  if (data.modDate == null) data.modDate = '';  // 수정일이 없으면 빈문자열
  modDate.innerHTML += data.modDate;

  const content = document.getElementById('content');
  content.innerHTML += data.content;

  // 수정버튼 클릭
  editBtn.addEventListener('click', function(e) {
    e.preventDefault();

    window.location.href = `./boardUpdate.html?id=${data.boardId}`;
  });

  // 삭제버튼 클릭
  delBtn.addEventListener('click', function(e) {
    e.preventDefault();

    if (confirm('삭제하시겠습니까?') == true) {
      deleteBoard(boardNum);
      window.location.href = `./boardList.html`;
    }
    else {
      return false;
    }
  });

  // 돌아가기버튼 클릭
  returnBtn.addEventListener('click', function(e) {
    e.preventDefault();

    window.location.href = `./boardList.html`;
  });
}