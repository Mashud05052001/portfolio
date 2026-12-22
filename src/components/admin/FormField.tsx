"use client";

import { TField, TValue, TValues } from "@/src/config/admin-forms";
import { toFormValues } from "@/src/lib/form-values";
import clsx from "clsx";
import dynamic from "next/dynamic";
import IconField from "./IconField";
import ListField from "./ListField";

const RichTextField = dynamic(() => import("./RichTextField"), {
  ssr: false,
  loading: () => <div className="field h-64" />,
});

type TProps = {
  field: TField;
  /** Where the value is, such as "metrics.0.value". The API names it the same. */
  path: string;
  value: TValue;
  errors: Record<string, string>;
  onChange: (value: TValue) => void;
};

/** Shows a list of fields and reports the changed values as a whole. */
export function FormFields({
  fields,
  path = "",
  values,
  errors,
  onChange,
}: {
  fields: TField[];
  path?: string;
  values: TValues;
  errors: Record<string, string>;
  onChange: (values: TValues) => void;
}) {
  return fields.map((field) => (
    <FormField
      key={field.name}
      field={field}
      path={path ? `${path}.${field.name}` : field.name}
      value={values[field.name]}
      errors={errors}
      onChange={(value) => onChange({ ...values, [field.name]: value })}
    />
  ));
}

export default function FormField({
  field,
  path,
  value,
  errors,
  onChange,
}: TProps) {
  // A problem in one line of a text is shown under the whole text.
  const errorPath =
    path in errors || field.type !== "lines"
      ? path
      : Object.keys(errors).find((key) => key.startsWith(`${path}.`));
  const error = errorPath && errors[errorPath];
  const describedBy = [field.hint && `${path}-hint`, error && `${path}-error`]
    .filter(Boolean)
    .join(" ");
  const inputProps = {
    id: path,
    className: "field",
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy || undefined,
  };
  const text = value as string;

  const renderInput = () => {
    switch (field.type) {
      case "textarea":
        return (
          <textarea
            {...inputProps}
            rows={3}
            value={text}
            onChange={(event) => onChange(event.target.value)}
          />
        );
      case "lines":
        return (
          <textarea
            {...inputProps}
            rows={Math.max(3, (value as string[]).length + 1)}
            value={(value as string[]).join("\n")}
            onChange={(event) =>
              onChange(event.target.value ? event.target.value.split("\n") : [])
            }
          />
        );
      case "select":
        return (
          <select
            {...inputProps}
            value={text}
            onChange={(event) => onChange(event.target.value)}
          >
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      case "icon":
        return <IconField {...inputProps} value={text} onChange={onChange} />;
      case "richtext":
        return (
          <RichTextField
            {...inputProps}
            label={field.label}
            value={text}
            onChange={onChange}
          />
        );
      case "list":
        return (
          <ListField
            field={field}
            path={path}
            items={value as TValues[]}
            errors={errors}
            onChange={onChange}
          />
        );
      case "group":
        return (
          <>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 accent-audio"
                checked={Boolean(value)}
                onChange={(event) =>
                  onChange(
                    event.target.checked ? toFormValues(field.fields) : null,
                  )
                }
              />
              {field.switchLabel}
            </label>
            {value && (
              <div className="field-grid mt-3">
                <FormFields
                  fields={field.fields}
                  path={path}
                  values={value as TValues}
                  errors={errors}
                  onChange={onChange}
                />
              </div>
            )}
          </>
        );
      default:
        return (
          <input
            {...inputProps}
            type={field.type}
            value={text}
            onChange={(event) => onChange(event.target.value)}
          />
        );
    }
  };

  const hint = field.hint && (
    <p id={`${path}-hint`} className="my-1 text-xs text-muted">
      {field.hint}
    </p>
  );
  const errorText = error && (
    <p id={`${path}-error`} className="mt-1 text-sm text-danger">
      {error}
    </p>
  );

  if (field.type === "list" || field.type === "group") {
    return (
      <fieldset className="wide min-w-0">
        <legend className="mb-1 text-sm font-semibold">{field.label}</legend>
        {hint}
        {renderInput()}
        {errorText}
      </fieldset>
    );
  }

  return (
    <div
      className={clsx(
        ["textarea", "lines", "richtext"].includes(field.type) && "wide",
      )}
    >
      <label
        htmlFor={field.type === "richtext" ? undefined : path}
        className="mb-1 block text-sm font-semibold"
      >
        {field.label}
        {field.isOptional && (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {renderInput()}
      {errorText}
      {hint}
    </div>
  );
}
