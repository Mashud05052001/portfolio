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
      <ul className="space-y-2">
        {items.map((item, index) => {
          const name = `${field.itemLabel} ${index + 1}`;

          return (
            <li
              key={index}
              className="rounded-lg border border-line p-2.5 sm:flex sm:flex-row-reverse sm:gap-2"
            >
              <div className="flex items-center sm:mt-6 sm:self-start">
                <p className="mr-auto text-sm font-semibold text-muted sm:sr-only">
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
              <div className="field-grid min-w-0 flex-1">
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
          className="secondary-action mt-2"
          onClick={() => onChange([...items, toFormValues(field.fields)])}
        >
          <Plus className="h-4 w-4" />
          Add {field.itemLabel.toLowerCase()}
        </button>
      )}
    </>
  );
}
