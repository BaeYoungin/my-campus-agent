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
    caveats: [
      "졸업기준 총 학점 129는 2021학년도 학점표 기준입니다.",
      "전공 세부 학점(최소전공, 심화전공 등)은 표 열 구분이 불명확해 이 화면에서는 계산하지 않습니다.",
      "심화전공 선택 시 학점, 복수전공·부전공·연계전공·교직 이수 조건은 학과 사무실에서 확인하세요.",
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
    caveats: [
      "학점표 제목은 2021학년도 기준이지만 본문 안내는 2017학년도 기준으로 적혀 있습니다.",
      "교육과정 편성표는 2023학년도 2학기 기준이며 2024학년도 과목과 다를 수 있습니다.",
      "전공 세부 학점과 졸업 조건은 학과 사무실에서 최종 확인하세요.",
    ],
  },
];
