import { createContext } from "react";
import { createContextualCan, useAbility as caslUseAbility } from "@casl/react";
import { PureAbility, AbilityClass, AbilityBuilder } from "@casl/ability";
import { USER_ROLE, UserRolesEnum } from "types/login";

type CRUD = "create" | "read" | "update" | "delete";
type Actions = CRUD | "manage";
type Subjects = "Teacher" | "Student" | "Class" | "Exam" | "All";

type AppAbility = PureAbility<[Actions, Subjects]>;
const AppAbility = PureAbility as AbilityClass<AppAbility>;

export function buildAbilityFor(role: USER_ROLE) {
  const { can, rules } = new AbilityBuilder(AppAbility);

  if (role === UserRolesEnum.Admin) {
    can("manage", "All");
  } else if (role === UserRolesEnum.Teacher) {
    can("manage", ["Student", "Exam"]);
  } else if (role === UserRolesEnum.Student) {
    can("read", ["Class", "Teacher", "Exam"]);
  }
  return new AppAbility(rules);
}

// Create Context for Ability
const AbilityContext = createContext<AppAbility>(undefined!);

// Create Can
export const Can = createContextualCan(AbilityContext.Consumer);

export const useAbility = () => caslUseAbility(AbilityContext);

export default AbilityContext;
