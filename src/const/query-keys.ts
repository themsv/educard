export const mutationKeys = {
  login: ["login"],
  register: ["register"],
  reset: ["reset-password"],
  setPassword: ["set-password"],
  create: (entity: "teacher" | "student" | "class" | "exam" | "subject") => [
    "create",
    entity,
  ],
  edit: (entity: "teacher" | "student" | "class" | "exam" | "subject") => [
    "edit",
    entity,
  ],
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
  student: {
    root: (orgId: string) => ["student", orgId],
    list: (orgId: string) => [...queryKeys.student.root(orgId), "list"],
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
  },
};
