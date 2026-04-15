/**
 * Modern Minimal Wedding Invitation Configuration
 *
 * Edit the values below to customize your wedding invitation.
 * Image files should be placed in the corresponding images/ subfolders
 * using sequential filenames (1.jpg, 2.jpg, ...).
 * The code auto-detects images by trying sequential filenames.
 *
 * Image folder conventions:
 *   images/hero/1.jpg       - Main wedding photo (single file)
 *   images/story/1.jpg, ... - Story section photos (auto-detected)
 *   images/gallery/1.jpg, . - Gallery photos (auto-detected)
 *   images/location/1.jpg   - Venue/map image (single file)
 *   images/og/1.jpg         - Kakao share thumbnail (single file)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: false,  // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "김항조",
    nameEn: "김항조",
    father: "김찬배",
    mother: "진희경",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "최유미",
    nameEn: "최유미",
    father: "최진영",
    mother: "이경언",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2026-09-01",
    time: "11:00",
    venue: "그랜드 오스티엄 인천",
    hall: "4층 블리스홀",
    address: "인천 미추홀구 매소홀로 618",
    tel: "0507-1405-5000",
    mapLinks: {
      kakao: "",
      naver: ""
    }
  },

  // ── 인사말 ──
  invitation: {
    title: "여긴 뭘로 채우지",
    message: "나는 헛뚱뚱이다.\n왜 헛뚱뚱이냐면\n그냥 헛뚱뚱이니까.\n\n시비걸지마라 기망조\n협조해라 기망조"
  },

  // ── 우리의 이야기 ──
  story: {
    title: "김용택 <어느 날>",
    content: "나는 어느 날이 좋다.\n어느 날 나는 태어났고,\n어느 날 당신도 만났으니까.\n\n그리고 오늘도 어느 날이니까."
  },

  // ── 오시는 길 ──
  // (mapLinks는 wedding 객체 내에 포함)

  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      { role: "신랑", name: "김항조", bank: "OO은행", number: "000-000-000000" },
      { role: "아버지", name: "김찬배", bank: "OO은행", number: "000-000-000000" },
      { role: "어머니", name: "진희경", bank: "OO은행", number: "000-000-000000" }
    ],
    bride: [
      { role: "신부", name: "최유미", bank: "신한은행", number: "110-495-055754" },
      { role: "아버지", name: "최진영", bank: "OO은행", number: "000-000-000000" },
      { role: "어머니", name: "이경언", bank: "OO은행", number: "000-000-000000" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  kakaoShare: {
    jsKey: "",
    title: "헛뚱뚱이 결혼식에 초대합니다",
    description: ""
  }
};
