export const mutationKeys = {
  login: ["login"],
  register: ["register"],
  reset: ["reset-password"],
  setPassword: ["set-password"],
  crud: (
    orgId: string,
    entity: "teacher" | "student" | "class" | "exam" | "subject",
    action: "create" | "update" | "delete",
  ) => [orgId, entity, action],
};

export const queryKeys = {
  teacher: {
    root: (orgId: string) => ["teacher", orgId],
    list: (orgId: string) => [...queryKeys.teacher.root(orgId), "list"],
    detail: (orgId: string, teacherId: string) => [
      ...queryKeys.teacher.root(orgId),
      "detail",
      teacherId,
    ],
  },
  class: {
    root: (orgId: string) => ["class", orgId],
    list: (orgId: string) => [...queryKeys.class.root(orgId), "list"],
    detail: (orgId: string, classId: string) => [
      ...queryKeys.class.root(orgId),
      "detail",
      classId,
    ],
  },
  student: {
    root: (orgId: string) => ["student", orgId],
    list: (orgId: string) => [...queryKeys.student.root(orgId), "list"],
    bySection: (orgId: string, sectionId: string) => [
      ...queryKeys.student.list(orgId),
      sectionId,
    ],
    detail: (orgId: string, studentId: string) => [
      ...queryKeys.student.root(orgId),
      "detail",
      studentId,
    ],
  },
  exam: {
    root: (orgId: string) => ["exam", orgId],
    list: (orgId: string) => [...queryKeys.exam.root(orgId), "list"],
    detail: (orgId: string, examId: string) => [
      ...queryKeys.exam.root(orgId),
      "detail",
      examId,
    ],
  },
  static: {
    root: ["static-data"],
    classes: () => [...queryKeys.static.root, "classes"],
    subjects: () => [...queryKeys.static.root, "subjects"],
    pincodes: (code: number) => [...queryKeys.static.root, "pincodes", code],
  },
};
