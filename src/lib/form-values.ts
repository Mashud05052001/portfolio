import { TField, TValue, TValues } from "@/src/config/admin-forms";

/** Takes the form's fields from saved data and fills in what is missing. */
export const toFormValues = (fields: TField[], data: TValues = {}): TValues => {
  const getValue = (field: TField): TValue => {
    const value = data[field.name];

    switch (field.type) {
      case "lines":
        return value ?? [];
      case "select":
        return value ?? field.options[0].value;
      case "group":
        return value ? toFormValues(field.fields, value as TValues) : null;
      case "list":
        return ((value ?? field.startItems ?? []) as TValues[]).map((item) =>
          toFormValues(field.fields, item),
        );
      default:
        return value ?? "";
    }
  };

  return Object.fromEntries(
    fields.map((field) => [field.name, getValue(field)]),
  );
};

/** Removes the empty lines that are left over from typing. */
export const toRequestData = (fields: TField[], values: TValues): TValues => {
  const getValue = (field: TField): TValue => {
    const value = values[field.name];

    switch (field.type) {
      case "lines":
        return (value as string[]).filter((line) => line.trim());
      case "group":
        return value && toRequestData(field.fields, value as TValues);
      case "list":
        return (value as TValues[]).map((item) =>
          toRequestData(field.fields, item),
        );
      default:
        return value;
    }
  };

  return Object.fromEntries(
    fields.map((field) => [field.name, getValue(field)]),
  );
};

/** Moves one item a place up (-1) or down (1). */
export const moveItem = <T>(items: T[], index: number, step: -1 | 1) => {
  const moved = [...items];
  [moved[index], moved[index + step]] = [moved[index + step], moved[index]];
  return moved;
};
