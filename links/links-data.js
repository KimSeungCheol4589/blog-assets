/**
 * 오프워크봇 링크 허브 데이터 파일 (links-data.js)
 * ----------------------------------------------------
 * 새 쿠팡파트너스 / 네이버 브랜드 커넥트 / 크몽 상품을 추가할 때
 * HTML은 건드리지 말고 아래 목록에 항목 1개만 추가하시면 자동으로 카드가 생깁니다!
 */

window.OFFWORKBOT_HUB = {
  profile: {
    name: "오프워크봇",
    handle: "@OffworkBot",
    badge: ">_ OFFWORKBOT · 3초 업무 자동화 연구소",
    tagline: "퇴근을 앞당기는 오프라인 자동화 도구 & 칼퇴 직장인 추천템 모음",
    avatar: "https://img.offworkbot.com/brand/profile-3d.png",
  },

  // 상단 4개 공식 채널 버튼
  channels: [
    {
      label: "유튜브 쇼츠",
      sub: "3초 자동화 영상",
      icon: "▶",
      url: "https://www.youtube.com/@OffworkBot",
      accent: "#ff4d4f",
    },
    {
      label: "네이버 블로그",
      sub: "카드뉴스·가이드",
      icon: "N",
      url: "https://blog.naver.com/offworkbot",
      accent: "#03c75a",
    },
    {
      label: "네이버 클립",
      sub: "핵심 숏폼 팁",
      icon: "⚡",
      url: "https://clip.naver.com/@offworkbot",
      accent: "#00d47e",
    },
    {
      label: "공식 블로그",
      sub: "무료 파이썬 코드",
      icon: "&lt;/&gt;",
      url: "https://www.offworkbot.com",
      accent: "#ffd644",
    },
  ],

  // 1. 크몽 3초 업무 자동화 프로그램 (현재 판매중 10종 + 스토어 전체)
  kmong: [
    {
      title: "엑셀 · CSV 파일 수십 개 한 번에 합치기",
      desc: "폴더만 고르면 3초 통합 · 출신 파일명 자동 기록 · 원본 안전 보존",
      tag: "인기 1위",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "엑셀 합치기 CSV 통합 자동화",
      url: "https://kmong.com/gig/931720",
      featured: true,
    },
    {
      title: "PDF 용량 줄이기 (인터넷 업로드 없이)",
      desc: "실측 26MB → 1MB 압축 · 3단계 화질 선택 · 회사 기밀 문서 안심",
      tag: "실측 26MB→1MB",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "PDF 압축 용량 줄이기 메일 첨부",
      url: "https://kmong.com/gig/931808",
      featured: true,
    },
    {
      title: "PDF 합치기 · 나누기 (오프라인)",
      desc: "계약서·통장사본 외부 전송 없이 합치고 필요한 쪽만 1초 추출",
      tag: "유출 ZERO",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "PDF 합치기 나누기 페이지 추출",
      url: "https://kmong.com/gig/931792",
      featured: true,
    },
    {
      title: "사진 용량 한꺼번에 줄이기",
      desc: "실측 27MB → 1MB · 목표 용량(KB/MB) 자동 맞춤 · 화질 유지",
      tag: "실측 27MB→1MB",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "사진 용량 줄이기 이미지 압축 쇼핑몰",
      url: "https://kmong.com/gig/931820",
      featured: false,
    },
    {
      title: "사진 여러 장 PDF 하나로 묶기",
      desc: "영수증·현장 사진 순서대로 정렬 · 가로·세로 비율 자동 맞춤",
      tag: "JPG→PDF",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "JPG PDF 변환 사진 PDF 묶기 영수증",
      url: "https://kmong.com/gig/931900",
      featured: false,
    },
    {
      title: "파일 이름 한꺼번에 바꾸기 (되돌리기 지원)",
      desc: "실측 300장 0.3초 변경 · 미리보기 표 확인 · 버튼 하나로 원복",
      tag: "원클릭 원복",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "파일명 일괄 변경 이름 바꾸기 되돌리기",
      url: "https://kmong.com/gig/938817",
      featured: false,
    },
    {
      title: "사진 워터마크 한꺼번에 넣기",
      desc: "실측 50장 4초 · 글자·로고 모두 지원 · 실시간 위치 미리보기",
      tag: "50장 4초",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "워터마크 사진 로고 일괄 쇼핑몰",
      url: "https://kmong.com/gig/931920",
      featured: false,
    },
    {
      title: "사진 형식 바꾸기 (WEBP · PNG · JPG)",
      desc: "안 열리는 WEBP·PNG 수십 장을 폴더째 넣고 3초 일괄 변환",
      tag: "일괄 변환",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "WEBP JPG PNG 사진 형식 변환",
      url: "https://kmong.com/gig/938847",
      featured: false,
    },
    {
      title: "중복 파일 찾기 (지우지 않고 안전 분리)",
      desc: "내용이 같은 사진·문서를 찾아 별도 폴더로 분리 · 원클릭 되돌리기",
      tag: "삭제 ZERO",
      meta: "10,000원 · 오프라인 .exe",
      keywords: "중복 파일 찾기 정리 용량 확보",
      url: "https://kmong.com/gig/939010",
      featured: false,
    },
    {
      title: "우리 회사 양식 1:1 맞춤 자동화 프로그램 제작",
      desc: "매주 반복하는 엑셀·파일 정리를 클릭 한 번 전용 .exe로 제작",
      tag: "맞춤 제작",
      meta: "30,000원~ · 1:1 상담",
      keywords: "맞춤 제작 엑셀 자동화 외주 프로그램",
      url: "https://kmong.com/gig/938911",
      featured: true,
    },
  ],

  // 2. 쿠팡파트너스 추천템 (아래 예시 형식대로 링크를 채워 넣으면 자동 표시됩니다!)
  // ※ url 이 비어 있는 항목은 화면에 자동으로 숨겨지며, url 을 넣는 순간 카드가 나타납니다.
  coupang: [
    /*
    {
      title: "로지텍 리프트 저소음 버티컬 마우스",
      desc: "하루 종일 엑셀·문서 작업해도 손목이 편안한 직장인 필수 마우스",
      tag: "손목 보호",
      meta: "쿠팡 로켓배송",
      image: "", // 선택: 상품 이미지 URL (비워두면 깔끔한 기본 아이콘 카드)
      keywords: "마우스 버티컬 손목 사무용 직장인",
      url: "https://link.coupang.com/a/여기에링크",
      featured: true,
    },
    */
  ],

  // 3. 네이버 브랜드 커넥트 추천템 (발급받은 브랜드 커넥트 URL을 넣으면 자동 표시됩니다!)
  brandConnect: [
    /*
    {
      title: "브랜드 커넥트 추천 상품명",
      desc: "실제 업무 효율을 높여주는 직장인 추천 아이템 한 줄 설명",
      tag: "네이버 특가",
      meta: "브랜드 커넥트",
      image: "",
      keywords: "키워드 입력",
      url: "https://naver.me/여기에링크",
      featured: true,
    },
    */
  ],

  // 공정위 필수 제휴 고지 문구 (해당 탭/항목이 있을 때 깔끔하게 자동 표시)
  disclosures: {
    coupang: "이 페이지의 쿠팡 추천 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.",
    brandConnect: "이 페이지의 네이버 추천 링크는 네이버 브랜드 커넥트 활동의 일환으로, 판매 발생 시 일정액의 수수료를 제공받습니다.",
  },
};
