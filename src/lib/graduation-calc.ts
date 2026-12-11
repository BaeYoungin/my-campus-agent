import type { DepartmentRequirements } from "@/data/graduation";

export type Progress = {
  totalEarned: number;
  totalRequired: number;
  totalRemaining: number;
  generalRequiredEarned: number;
  generalRequiredRemaining: number;
  generalElectiveEarned: number;
  generalElectiveRemaining: number;
  // 총 학점과 교양 기준을 모두 충족했는지 (전공 세부 기준은 계산하지 않음)
  meetsTotal: boolean;
  meetsGeneral: boolean;
};

function remaining(required: number, earned: number) {
  return Math.max(0, required - earned);
}

// 이수 학점 입력값으로 졸업요건 충족 여부를 계산합니다.
// 전공 세부 학점은 원문 표에서 열 구분이 불명확하므로 계산하지 않습니다 (caveats 참고).
export function calcProgress(
  dept: DepartmentRequirements,
  earned: { generalRequired: number; generalElective: number; total: number },
): Progress {
  const grRemain = remaining(dept.general.required, earned.generalRequired);
  const geRemain = remaining(dept.general.elective, earned.generalElective);
  const totalRemain = remaining(dept.totalCredits, earned.total);

  return {
    totalEarned: earned.total,
    totalRequired: dept.totalCredits,
    totalRemaining: totalRemain,
    generalRequiredEarned: earned.generalRequired,
    generalRequiredRemaining: grRemain,
    generalElectiveEarned: earned.generalElective,
    generalElectiveRemaining: geRemain,
    meetsTotal: totalRemain === 0,
    meetsGeneral: grRemain === 0 && geRemain === 0,
  };
}
