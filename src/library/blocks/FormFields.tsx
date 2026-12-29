import { AlertCircle } from "lucide-react";
import type { FormField } from "../data/defineDataSet";
import { count } from "./format";

export default function FormFields({ fields }: { fields: FormField[] }) {
  return (
    <div className="flex flex-col gap-5">
      {fields.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={field.key}
            className="block pb-1.5 text-sm font-medium"
          >
            {field.label}
            {field.type === "money" && " in €"}
            {field.optional && (
              <span className="font-normal text-tpl-text-muted">
                {" "}
                (optional)
              </span>
            )}
          </label>
          <Control field={field} />
          {field.error && (
            <p
              id={`${field.key}-error`}
              className="flex items-center gap-1.5 pt-1.5 text-sm text-tpl-danger"
            >
              <AlertCircle size={16} aria-hidden className="shrink-0" />
              {field.error}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

const inputTypes = {
  email: "email",
  phone: "tel",
  date: "date",
} as const;

function Control({ field }: { field: FormField }) {
  const { key, type, error } = field;
  const value = error ? "" : field.value;
  const props = {
    id: key,
    name: key,
    required: !field.optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${key}-error` : undefined,
    // 16px on small screens, as iOS zooms into inputs with smaller text.
    className: `block w-full rounded-md border bg-tpl-surface px-3 py-2 text-base sm:text-sm ${
      error ? "border-tpl-danger" : "border-tpl-text-muted"
    }`,
  };

  switch (type) {
    case "longText":
      return <textarea {...props} rows={4} defaultValue={value} />;
    case "person":
    case "status":
      return (
        <select {...props} defaultValue={value}>
          <option value={value}>{value || "Please select"}</option>
        </select>
      );
    case "money":
      return (
        <input
          {...props}
          inputMode="numeric"
          defaultValue={error ? "" : count.format(field.value)}
        />
      );
    case "email":
    case "phone":
    case "date":
      return <input {...props} type={inputTypes[type]} defaultValue={value} />;
    default:
      // Links are entered as text, as `type="url"` would demand "https://".
      return <input {...props} type="text" defaultValue={value} />;
  }
}
