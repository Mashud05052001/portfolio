"use client";

import { api, publish, useApi } from "@/src/lib/admin-api";
import { moveItem } from "@/src/lib/form-values";
import { useAdminForm, useUnsavedWarning } from "@/src/lib/use-admin-form";
import { TSection, TSectionId } from "@/src/types";
import FormField from "./FormField";
import LoadState from "./LoadState";
import MoveButtons from "./MoveButtons";
import SaveBar from "./SaveBar";

const sectionNames: Record<TSectionId, string> = {
  stats: "Numbers and skill icons",
  "about-me": "About",
  research: "Research",
  projects: "Projects",
  skills: "Skills",
  experience: "Experience",
  education: "Education",
  awards: "Awards",
  leadership: "Leadership",
  languages: "Languages",
  blogs: "Writing",
  "contact-me": "Contact",
};

function SectionList({ sections }: { sections: TSection[] }) {
  const form = useAdminForm(sections);
  useUnsavedWarning(form.isDirty);

  const change = (index: number, changes: Partial<TSection>) =>
    form.setValues(
      form.values.map((section, place) =>
        place === index ? { ...section, ...changes } : section,
      ),
    );
  const save = async (values: TSection[]) => {
    await api("PUT", "section", values);
    await publish("Sections saved");
  };

  return (
    <form ref={form.formRef} onSubmit={form.submit(save)} noValidate>
      <ul className="space-y-3">
        {form.values.map((section, index) => {
          const name = sectionNames[section.id];
          const hasError = Object.keys(form.errors).some((path) =>
            path.startsWith(`${index}.`),
          );

          return (
            <li
              key={section.id}
              className="rounded-2xl border border-line px-4 py-2"
            >
              <div className="flex items-center">
                <h2 className="mr-auto font-semibold">{name}</h2>
                <label className="flex min-h-11 items-center gap-2 px-3 text-sm">
                  <input
                    type="checkbox"
                    aria-label={`Show ${name}`}
                    className="h-5 w-5 accent-audio"
                    checked={section.isVisible}
                    onChange={(event) =>
                      change(index, { isVisible: event.target.checked })
                    }
                  />
                  Show
                </label>
                <MoveButtons
                  name={name}
                  index={index}
                  count={form.values.length}
                  onMove={(step) =>
                    form.setValues(moveItem(form.values, index, step))
                  }
                />
              </div>
              {section.id !== "stats" && (
                <details open={hasError}>
                  <summary className="cursor-pointer py-2 text-sm text-muted hover:text-fg">
                    Title and text
                    <span className="sr-only"> of {name}</span>
                  </summary>
                  <div className="space-y-4 pb-3 pt-2">
                    <FormField
                      field={{ name: "title", label: "Title", type: "text" }}
                      path={`${index}.title`}
                      value={section.title}
                      errors={form.errors}
                      onChange={(title) =>
                        change(index, { title: title as string })
                      }
                    />
                    <FormField
                      field={{
                        name: "menuLabel",
                        label: "Name in the menu",
                        type: "text",
                        isOptional: true,
                        hint: "Leave it empty to keep the section out of the menu. The menu has room for about seven.",
                      }}
                      path={`${index}.menuLabel`}
                      value={section.menuLabel}
                      errors={form.errors}
                      onChange={(menuLabel) =>
                        change(index, { menuLabel: menuLabel as string })
                      }
                    />
                    <FormField
                      field={{
                        name: "lead",
                        label: "Text under the title",
                        type: "textarea",
                        isOptional: true,
                      }}
                      path={`${index}.lead`}
                      value={section.lead}
                      errors={form.errors}
                      onChange={(lead) =>
                        change(index, { lead: lead as string })
                      }
                    />
                  </div>
                </details>
              )}
            </li>
          );
        })}
      </ul>
      <SaveBar
        text="Save sections"
        isDirty={form.isDirty}
        isSaving={form.isSaving}
      />
    </form>
  );
}

export default function SectionsForm() {
  const { data, error, reload } = useApi<TSection[]>("section");

  return (
    <>
      <h1 className="font-display text-4xl font-bold">Page sections</h1>
      <p className="mb-6 mt-2 text-muted">
        The order here is the order on the homepage. A section without any
        content stays hidden.
      </p>
      {data ? (
        <SectionList sections={data} />
      ) : (
        <LoadState error={error} onRetry={reload} />
      )}
    </>
  );
}
