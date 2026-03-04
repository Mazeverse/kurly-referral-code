function copyCode(){
const code = document.getElementById("inviteCode").innerText;
navigator.clipboard.writeText(code);
alert("추천인 아이디가 복사되었습니다.");
}
