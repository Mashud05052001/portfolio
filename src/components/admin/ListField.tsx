import { TField, TValue, TValues } from "@/src/config/admin-forms";
import { moveItem, toFormValues } from "@/src/lib/form-values";
import { Plus, Trash2 } from "lucide-react";
import { FormFields } from "./FormField";
import MoveButtons from "./MoveButtons";

type TProps = {
  field: Extract<TField, { type: "list" }>;
  path: string;
  items: TValues[];
  errors: Record<string, string>;
  onChange: (value: TValue) => void;
};

export default function ListField({
  field,
  path,
  items,
  errors,
  onChange,
}: TProps) {
  const isFixed = Boolean(field.startItems);

  return (
    <>
      <ul className="space-y-4">
        {items.map((item, index) => {
          const name = `${field.itemLabel} ${index + 1}`;

          return (
            <li key={index} className="rounded-2xl border border-line p-4">
              <div className="mb-3 flex min-h-11 items-center">
                <p className="mr-auto text-sm font-semibold text-muted">
                  {name}
                </p>
                <MoveButtons
                  name={name}
                  index={index}
                  count={items.length}
                  onMove={(step) => onChange(moveItem(items, index, step))}
                />
                {!isFixed && (
                  <button
                    type="button"
                    className="icon-link shrink-0 hover:text-danger"
                    aria-label={`Remove ${name}`}
                    onClick={() =>
                      onChange(items.filter((_, place) => place !== index))
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="grid items-end gap-4 sm:grid-cols-2 [&>:has(textarea)]:col-span-full">
                <FormFields
                  fields={field.fields}
                  path={`${path}.${index}`}
                  values={item}
                  errors={errors}
                  onChange={(values) =>
                    onChange(
                      items.map((old, place) =>
                        place === index ? values : old,
                      ),
                    )
                  }
                />
              </div>
            </li>
          );
        })}
      </ul>
      {!isFixed && (
        <button
          type="button"
          className="secondary-action mt-4 !h-11"
          onClick={() => onChange([...items, toFormValues(field.fields)])}
        >
          <Plus className="h-4 w-4" />
          Add {field.itemLabel.toLowerCase()}
        </button>
      )}
    </>
  );
}
