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
    
  // 제목 최대 길이 제한
  title.addEventListener("input", function() {
    if (title.value.length > 50) {
        alert("제목은 최대 50자까지 입력할 수 있습니다.");
        title.value = title.value.slice(0, 50);
    }
  });

  // 내용 최대 길이 제한
  content.addEventListener("input", function() {
    if (content.value.length > 1500) {
      alert("내용은 최대 1500자까지 입력할 수 있습니다.");
      content.value = content.value.slice(0, 1500);
    }
  });

  // 작성자 최대 길이 제한
  writer.addEventListener("input", function() {
    if (writer.value.length > 10) {
      alert("이름은 최대 10자까지 입력할 수 있습니다.");
      writer.value = writer.value.slice(0, 10);
    }
  });

  // 등록버튼 클릭
  regBtn.addEventListener('click', function(e) {
    e.preventDefault();

    // 제목, 내용 최소 길이 제한
    if (title.value.length < 2) {
      alert('제목은 2자 이상 입력해주세요.');
      return;
    }
    if (content.value.length < 2) {
      alert('내용은 2자 이상 입력해주세요.');
      return;
    }
    if (writer.value.length < 1) {
      alert('이름을 입력해주세요.');
      return;
    }

    const newData = {
        title: document.getElementById('title').value,
        content: document.getElementById('content').value,
        writer: document.getElementById('writer').value
    };

    postBoard(newData);
    alert('게시물이 등록되었습니다.');
    window.location.href = `./boardList.html`;
  });

  // 돌아가기버튼 클릭
  returnBtn.addEventListener('click', function(e) {
    e.preventDefault();

    window.location.href = `./boardList.html`;
  });
}