import { useEffect, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MediaUrlField } from "@/components/admin/MediaPickerDialog";
import type { DbMediaAsset } from "@/lib/supabase/types";
import { cn } from "@/lib/utils";

/** A department option for department_select fields */
export type DepartmentOption = { id: string; name: string; slug: string; is_active?: boolean };

const NONE_SELECT_VALUE = "__none__";

export type AdminField = {
  key: string;
  label: string;
  type?:
    | "text"
    | "number"
    | "date"
    | "textarea"
    | "boolean"
    | "media_url"
    | "department_select"
    | "department_slug_select";
  defaultValue?: string | number | boolean;
  mediaKinds?: DbMediaAsset["media_kind"][];
};

export type ItemSelectorConfig<T> = {
  label: string;
  createLabel?: string;
  getItemLabel?: (row: T) => string;
};

type AdminResourcePanelProps<T extends { id: string }> = {
  title: string;
  rows: T[];
  fields: AdminField[];
  onRefresh: () => Promise<void>;
  onCreate: (payload: Record<string, unknown>) => Promise<void>;
  onUpdate: (id: string, payload: Record<string, unknown>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  columns: { key: keyof T | string; label: string }[];
  mediaAssets?: DbMediaAsset[];
  /** Departments list for department_select / department_slug_select fields — fetched from Supabase */
  departments?: DepartmentOption[];
  /** Optional item selector dropdown at top of panel for selecting existing item to edit or creating new */
  itemSelector?: ItemSelectorConfig<T>;
  selectedItemId?: string | null;
  onSelectedItemChange?: (id: string | null) => void;
};

export function AdminResourcePanel<T extends { id: string }>({
  title,
  rows,
  fields,
  onRefresh,
  onCreate,
  onUpdate,
  onDelete,
  columns,
  mediaAssets = [],
  departments = [],
  itemSelector,
  selectedItemId,
  onSelectedItemChange,
}: AdminResourcePanelProps<T>) {
  const [editingId, setEditingId] = useState<string | null>(selectedItemId ?? null);
  const [form, setForm] = useState<Record<string, unknown>>(() =>
    Object.fromEntries(fields.map((f) => [f.key, f.defaultValue ?? ""])),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setForm(Object.fromEntries(fields.map((f) => [f.key, f.defaultValue ?? ""])));
    setError(null);
    setSuccess(null);
    onSelectedItemChange?.(null);
  };

  const loadRow = (row: T) => {
    setEditingId(row.id);
    setForm(
      Object.fromEntries(
        fields.map((f) => {
          const raw = (row as Record<string, unknown>)[f.key] ?? f.defaultValue ?? "";
          const val = Array.isArray(raw) ? raw.join("\n") : raw;
          return [f.key, val];
        }),
      ),
    );
    onSelectedItemChange?.(row.id);
  };

  useEffect(() => {
    if (selectedItemId === undefined) return;
    if (selectedItemId === null || selectedItemId === "__new__" || selectedItemId === "all") {
      if (editingId !== null) {
        setEditingId(null);
        setForm(Object.fromEntries(fields.map((f) => [f.key, f.defaultValue ?? ""])));
        setError(null);
        setSuccess(null);
      }
    } else {
      if (editingId !== selectedItemId) {
        const row = rows.find((r) => r.id === selectedItemId);
        if (row) {
          setEditingId(row.id);
          setForm(
            Object.fromEntries(
              fields.map((f) => {
                const raw = (row as Record<string, unknown>)[f.key] ?? f.defaultValue ?? "";
                const val = Array.isArray(raw) ? raw.join("\n") : raw;
                return [f.key, val];
              }),
            ),
          );
        }
      }
    }
  }, [selectedItemId, rows, editingId, fields]);

  const submit = async () => {
    setBusy(true);
    setError(null);
    setSuccess(null);
    try {
      const payload = Object.fromEntries(
        fields.map((f) => {
          const val = form[f.key];
          if (f.type === "number") return [f.key, Number(val)];
          if (f.type === "boolean") return [f.key, Boolean(val)];
          if (f.type === "department_select") {
            // Pass the UUID as-is; empty string becomes null so the FK is nullable
            return [f.key, val === "" ? null : val];
          }
          if (f.type === "department_slug_select") {
            return [f.key, val === "" ? "" : val];
          }
          if (f.type === "textarea" && typeof val === "string" && f.key.includes("areas")) {
            return [
              f.key,
              val
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean),
            ];
          }
          return [f.key, val];
        }),
      );
      if (editingId) await onUpdate(editingId, payload);
      else await onCreate(payload);
      resetForm();
      setSuccess("Changes saved successfully.");
      await onRefresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    setBusy(true);
    setError(null);
    try {
      await onDelete(id);
      if (editingId === id) resetForm();
      await onRefresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-bold text-navy">{title}</h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onRefresh()}
          disabled={busy}
        >
          Refresh
        </Button>
      </div>

      <div className="card-premium grid gap-4 p-5 md:grid-cols-2">
        {itemSelector && (
          <div className="md:col-span-2 rounded-xl border-2 border-brand/30 bg-light-blue/20 p-4 shadow-soft">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Label htmlFor="item-selector" className="text-sm font-bold text-navy flex items-center gap-1.5">
                  <span aria-hidden="true">🏛️</span> {itemSelector.label}
                </Label>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select any department from the dropdown to load and edit its details, or choose create new.
                </p>
              </div>
              <Button
                type="button"
                variant={editingId ? "outline" : "default"}
                size="sm"
                onClick={resetForm}
                disabled={!editingId}
                className="self-start sm:self-auto shrink-0 font-semibold"
              >
                + New Department
              </Button>
            </div>
            <div className="mt-3">
              <Select
                value={editingId ?? "__new__"}
                onValueChange={(val) => {
                  if (val === "__new__") {
                    resetForm();
                  } else {
                    const row = rows.find((r) => r.id === val);
                    if (row) loadRow(row);
                  }
                }}
              >
                <SelectTrigger id="item-selector" className="w-full bg-surface-white font-medium border-border">
                  <SelectValue placeholder="Select a department to edit or create new…" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__new__">
                    {itemSelector.createLabel ?? "+ Create New Department"}
                  </SelectItem>
                  {rows.map((row) => (
                    <SelectItem key={row.id} value={row.id}>
                      {itemSelector.getItemLabel
                        ? itemSelector.getItemLabel(row)
                        : (row as Record<string, unknown>).name
                        ? String((row as Record<string, unknown>).name)
                        : (row as Record<string, unknown>).title
                        ? String((row as Record<string, unknown>).title)
                        : row.id}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
        {fields.map((field) => (
          <div
            key={field.key}
            className={
              field.type === "textarea" || field.type === "media_url" ? "md:col-span-2" : ""
            }
          >
            {field.type === "media_url" ? (
              <MediaUrlField
                label={field.label}
                value={String(form[field.key] ?? "")}
                onChange={(url) => setForm((prev) => ({ ...prev, [field.key]: url }))}
                assets={mediaAssets}
                kinds={field.mediaKinds ?? ["pdf", "other"]}
              />
            ) : field.type === "department_select" ? (
              (() => {
                const selectedId = String(form[field.key] ?? "");
                const selectableDepartments = departments.filter(
                  (d) => d.is_active !== false || d.id === selectedId,
                );
                return (
                  <>
                    <Label htmlFor={field.key}>{field.label}</Label>
                    <Select
                      value={selectedId || NONE_SELECT_VALUE}
                      onValueChange={(val) => {
                        const nextId = val === NONE_SELECT_VALUE ? "" : val;
                        setForm((prev) => {
                          const next: Record<string, unknown> = { ...prev, [field.key]: nextId };
                          if ("dept_label" in prev) {
                            const prevDept = departments.find((d) => d.id === prev[field.key]);
                            const currentLabel = String(prev["dept_label"] ?? "").trim();
                            if (!currentLabel || (prevDept && currentLabel === prevDept.name)) {
                              const nextDept = departments.find((d) => d.id === nextId);
                              next["dept_label"] = nextDept?.name ?? "";
                            }
                          }
                          return next;
                        });
                      }}
                    >
                      <SelectTrigger id={field.key} className="mt-1.5 w-full">
                        <SelectValue placeholder="Select department…" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={NONE_SELECT_VALUE}>— None —</SelectItem>
                        {selectableDepartments.map((d) => (
                          <SelectItem key={d.id} value={d.id}>
                            {d.name}
                            {d.is_active === false ? " (inactive)" : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </>
                );
              })()
            ) : field.type === "department_slug_select" ? (
              (() => {
                const selectedSlug = String(form[field.key] ?? "");
                const selectableDepartments = departments.filter(
                  (d) => d.is_active !== false || d.slug === selectedSlug,
                );
                return (
                  <>
                    <Label htmlFor={field.key}>{field.label}</Label>
                    <Select
                      value={selectedSlug || NONE_SELECT_VALUE}
                      onValueChange={(val) => {
                        const nextSlug = val === NONE_SELECT_VALUE ? "" : val;
                        setForm((prev) => {
                          const next: Record<string, unknown> = { ...prev, [field.key]: nextSlug };
                          if ("name" in prev) {
                            const currentName = String(prev["name"] ?? "").trim();
                            const prevDept = departments.find((d) => d.slug === prev[field.key]);
                            if (!currentName || (prevDept && currentName === prevDept.name)) {
                              const nextDept = departments.find((d) => d.slug === nextSlug);
                              if (nextDept) next["name"] = nextDept.name;
                            }
                          }
                          return next;
                        });
                      }}
                    >
                      <SelectTrigger id={field.key} className="mt-1.5 w-full">
                        <SelectValue placeholder="Select department…" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={NONE_SELECT_VALUE}>— None / Custom —</SelectItem>
                        {selectableDepartments.map((d) => (
                          <SelectItem key={d.slug} value={d.slug}>
                            {d.name} ({d.slug})
                            {d.is_active === false ? " (inactive)" : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </>
                );
              })()
            ) : (
              <>
                <Label htmlFor={field.key}>{field.label}</Label>
                {field.type === "textarea" ? (
                  <Textarea
                    id={field.key}
                    className="mt-1.5"
                    value={String(form[field.key] ?? "")}
                    onChange={(e) => setForm((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  />
                ) : field.type === "boolean" ? (
                  <div className="mt-2 flex items-center gap-2">
                    <Switch
                      id={field.key}
                      checked={Boolean(form[field.key])}
                      onCheckedChange={(checked) =>
                        setForm((prev) => ({ ...prev, [field.key]: checked }))
                      }
                    />
                    <span className="text-sm text-muted-foreground">
                      {form[field.key] ? "Yes" : "No"}
                    </span>
                  </div>
                ) : (
                  <Input
                    id={field.key}
                    type={
                      field.type === "number" ? "number" : field.type === "date" ? "date" : "text"
                    }
                    className="mt-1.5"
                    value={String(form[field.key] ?? "")}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        [field.key]: field.type === "number" ? e.target.value : e.target.value,
                      }))
                    }
                  />
                )}
              </>
            )}
          </div>
        ))}
        <div className="flex flex-wrap gap-2 md:col-span-2">
          <Button type="button" onClick={submit} disabled={busy}>
            {editingId ? "Update" : "Create"}
          </Button>
          {editingId && (
            <Button type="button" variant="outline" onClick={resetForm} disabled={busy}>
              Cancel edit
            </Button>
          )}
        </div>
        {error && <p className="text-sm text-red md:col-span-2">{error}</p>}
        {success && <p className="text-sm font-medium text-brand md:col-span-2">{success}</p>}
      </div>

      <div className="card-premium overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((c) => (
                <TableHead key={String(c.key)}>{c.label}</TableHead>
              ))}
              <TableHead className="w-32">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                {columns.map((c) => (
                  <TableCell key={String(c.key)} className="max-w-xs truncate">
                    {String((row as Record<string, unknown>)[c.key as string] ?? "")}
                  </TableCell>
                ))}
                <TableCell>
                  <div className="flex gap-2">
                    <Button type="button" size="sm" variant="outline" onClick={() => loadRow(row)}>
                      Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      onClick={() => remove(row.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

const CMS_TAB =
  "rounded-md border border-border bg-surface-white shadow-none data-[state=active]:border-transparent data-[state=active]:bg-brand data-[state=active]:text-white data-[state=active]:shadow-none";

export function AdminTabsShell({
  children,
  defaultTab = "homepage",
  tab,
  onTabChange,
}: {
  children: React.ReactNode;
  defaultTab?: string;
  tab?: string;
  onTabChange?: (tab: string) => void;
  departments?: DepartmentOption[];
  selectedDepartmentId?: string | null;
  onSelectDepartment?: (id: string | null) => void;
  onSelectGallery?: () => void;
}) {
  const [internalTab, setInternalTab] = useState(defaultTab);
  const currentTab = tab ?? internalTab;
  const handleTabChange = (t: string) => {
    if (onTabChange) onTabChange(t);
    else setInternalTab(t);
  };

  return (
    <Tabs value={currentTab} onValueChange={handleTabChange} className="space-y-6">
      <TabsList className="flex h-auto flex-wrap gap-1.5 bg-transparent p-0">
        <TabsTrigger value="overview" className={CMS_TAB}>
          Overview
        </TabsTrigger>
        <TabsTrigger value="homepage" className={CMS_TAB}>
          Homepage
        </TabsTrigger>
        <TabsTrigger value="site" className={CMS_TAB}>
          Site pages
        </TabsTrigger>
        <TabsTrigger value="about" className={CMS_TAB}>
          About
        </TabsTrigger>
        <TabsTrigger value="principal" className={CMS_TAB}>
          Principal
        </TabsTrigger>
        <TabsTrigger value="contact" className={CMS_TAB}>
          Contact
        </TabsTrigger>
        <TabsTrigger value="campus" className={CMS_TAB}>
          Campus
        </TabsTrigger>
        <TabsTrigger value="navigation" className={CMS_TAB}>
          Navigation
        </TabsTrigger>
        <TabsTrigger value="media" className={CMS_TAB}>
          Media
        </TabsTrigger>
        <TabsTrigger value="notices" className={CMS_TAB}>
          Notices
        </TabsTrigger>
        <TabsTrigger value="events" className={CMS_TAB}>
          Events
        </TabsTrigger>
        <TabsTrigger value="departments" className={CMS_TAB}>
          Departments
        </TabsTrigger>
        <TabsTrigger value="programs" className={CMS_TAB}>
          Programs
        </TabsTrigger>
        <TabsTrigger value="admissions" className={CMS_TAB}>
          Admissions
        </TabsTrigger>
        <TabsTrigger value="users" className={CMS_TAB}>
          Users
        </TabsTrigger>
      </TabsList>
      {children}
    </Tabs>
  );
}

export { TabsContent };
