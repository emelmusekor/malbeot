# 말벗

영어, 일본어, 중국어 첫걸음을 하루 20분씩 일주일 동안 익히는 학습 페이지입니다. 낱말, 문장, 대화를 배우고 날마다 보스 문제를 풉니다.

- 주소: https://emelmusekor.github.io/malbeot/

## 파일

| 파일 | 내용 |
|---|---|
| `index.html`, `style.css` | 화면 |
| `app.js` | 학습 진행 |
| `data/` | 언어별 내용(`en.js`, `ja.js`, `zh.js`) |
| `server/Code.gs` | 회원과 기록을 저장하는 구글 Apps Script |
| `net-config.js` | 서버 주소. 비워 두면 기록이 그 기기에만 저장됩니다 |
| `admin.html` | 가입 승인 화면 |
| `autotest.js` | 자동 시험 |

## 고치기

`index.html`을 브라우저에서 열면 바로 실행됩니다. 배우는 내용은 `data/`에서 고칩니다. main 브랜치에 올리면 위 주소에 반영됩니다.
