// 학과별 졸업요건 (시범: 2개 학과)
// 원문 표에서 확실히 읽힌 값만 담았습니다. 열 매핑이 불확실한 세부 학점은 넣지 않았습니다.

export type DepartmentRequirements = {
  id: string;
  name: string;
  // 졸업요건 학점표 기준 학년도
  ruleYear: string;
  // 교육과정 편성표 기준 학년도
  curriculumYear: string;
  sourceUrl: string;
  // 졸업기준 총 학점 (표의 "졸업기준 학점" 열)
  totalCredits: number;
  // 교양 영역 (표의 교양 30 = 교양필수 9 + 교양선택 21, 두 학과 표 모두 동일하게 읽힘)
  general: { required: number; elective: number };
  // 학점표 원문 값 (표 셀을 왼쪽에서 오른쪽 순서로 그대로 옮긴 것)
  ruleCells: string[];
  // 원문 표의 열 이름 (ruleCells와 개수가 다를 수 있어 참고용)
  ruleHeaders: string;
  // 이수 방식별 기준 (복수전공 / 부전공 / 연계전공 / 교직)
  altRequirements?: { label: string; value: string }[];
  // 확인이 필요한 사항 (화면에 함께 표시)
  caveats: string[];
};

export const DEPARTMENTS: DepartmentRequirements[] = [
  {
    id: "library-information",
    name: "문헌정보학과",
    ruleYear: "2021",
    curriculumYear: "2021",
    sourceUrl: "https://lais.pusan.ac.kr/lais/9222/subview.do",
    totalCredits: 129,
    general: { required: 9, elective: 21 },
    ruleCells: ["9", "21", "12", "21/15", "24", "27", "129"],
    ruleHeaders: "교양필수 | 교양선택 | 최소전공 | 심화전공 | 전공기초 | 전공일반(필수/선택) | 졸업기준학점 (원문 열 구분 재확인 필요)",
    altRequirements: [
      { label: "복수전공", value: "42~72" },
      { label: "부전공", value: "21" },
      { label: "연계전공", value: "48~57" },
      { label: "교직", value: "22" },
    ],
    caveats: [
      "졸업기준 총 학점 129는 2021학년도 학점표 기준입니다.",
      "원문 표의 '21/15'와 '12' 열이 무엇을 뜻하는지 셀 구조상 확실하지 않아 세부 학점은 계산에 넣지 않았습니다.",
      "전공 세부 학점(전공기초·전공필수·전공선택) 계산은 편성표의 과목별 학점 기준으로 추후 추가할 수 있습니다.",
    ],
  },
  {
    id: "chinese-language",
    name: "중어중문학과",
    ruleYear: "2021",
    curriculumYear: "2023",
    sourceUrl: "https://china.pusan.ac.kr/china/3069/subview.do",
    totalCredits: 126,
    general: { required: 9, elective: 21 },
    ruleCells: ["9", "21", "12", "18/18", "21", "27", "126"],
    ruleHeaders: "교양필수 | 교양선택 | 최소전공 | 심화전공 | 전공기초 | 전공일반(필수/선택) | 졸업기준학점 (원문 열 구분 재확인 필요)",
    caveats: [
      "학점표 제목은 2021학년도 기준이지만 본문 안내는 2017학년도 기준으로 적혀 있습니다.",
      "교육과정 편성표는 2023학년도 2학기 기준이며 2024학년도 과목과 다를 수 있습니다.",
      "전공 세부 학점과 졸업 조건은 학과 사무실에서 최종 확인하세요.",
    ],
  },
];
