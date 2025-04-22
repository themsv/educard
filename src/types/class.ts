interface Section extends SectionInput {
  uuid: string;

  // section_name: string;
  // info: string | null;
  // section_teacher_id: string | null;

  student_count: number;
  section_teacher_name: string | null;
  status: string;
}

export interface ClassInfo {
  uuid: string;

  class_id: number;
  info: string;
  class_teacher_id: string;
  sections: Section[];

  organization_id: string;
  total_student_count: number;
  class_teacher_name: string;
  class_name: string;

  status: string;
}

export interface ClassPayload {
  class_id: number;
  info: string;
  class_teacher_id: string;
  sections: SectionInput[];
}

interface SectionInput {
  section_name: string;
  info: string;
  section_teacher_id: string;
}
