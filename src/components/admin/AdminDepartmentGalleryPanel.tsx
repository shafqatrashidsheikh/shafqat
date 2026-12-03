import { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  ImageIcon,
  Loader2,
  Maximize2,
  RefreshCw,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GPW_DEPARTMENTS } from "@/lib/departments-data";
import { formatByteSize, inferMediaKind } from "@/lib/media/kind";
import { uploadMediaFile } from "@/lib/media/upload";
import type { DbDepartment, DbMediaAsset } from "@/lib/supabase/types";
import { cn } from "@/lib/utils";
import { cmaCreateMediaAsset, cmaDeleteMediaAsset } from "@/server/cma/media";
import { cmaUpdateDepartment } from "@/server/cma/mutations";

const OFFICIAL_DEPARTMENT_SLUGS = new Set(GPW_DEPARTMENTS.map((d) => d.slug));

function assetMatchesDepartment(asset: DbMediaAsset, dept: DbDepartment): boolean {
  if (asset.media_kind !== "image") return false;
  const deptIdTag = `dept:${dept.id}`;
  const deptSlugTag = `dept-slug:${dept.slug}`;
  const tags = Array.isArray(asset.tags) ? asset.tags : [];
  if (
    tags.includes(deptIdTag) ||
    tags.includes(deptSlugTag) ||
    tags.includes(dept.id) ||
    tags.includes(dept.slug)
  ) {
    return true;
  }
  return (
    asset.folder === "departments" &&
    (asset.storage_path.includes(dept.slug) ||
      (asset.asset_key ?? "").includes(dept.slug) ||
      asset.title.toLowerCase().includes(dept.slug))
  );
}

type AdminDepartmentGalleryPanelProps = {
  departments: DbDepartment[];
  mediaAssets: DbMediaAsset[];
  accessToken: string;
  selectedDepartmentId?: string | null;
  onDepartmentChange?: (deptId: string) => void;
  onRefresh: () => Promise<void>;
};

export function AdminDepartmentGalleryPanel({
  departments,
  mediaAssets,
  accessToken,
  selectedDepartmentId,
  onDepartmentChange,
  onRefresh,
}: AdminDepartmentGalleryPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const galleryDepartments = useMemo(() => {
    const official = departments.filter((d) => OFFICIAL_DEPARTMENT_SLUGS.has(d.slug));
    return official.length > 0 ? official : departments.slice(0, 8);
  }, [departments]);

  // Default to provided selectedDepartmentId if valid, otherwise first official department
  const [internalDeptId, setInternalDeptId] = useState<string>(() => {
    if (selectedDepartmentId === "all") return "all";
    if (selectedDepartmentId && selectedDepartmentId !== "__new__") {
      const found = galleryDepartments.find((d) => d.id === selectedDepartmentId);
      if (found) return found.id;
    }
    return galleryDepartments[0]?.id ?? "all";
  });

  const activeDeptId =
    selectedDepartmentId && selectedDepartmentId !== "__new__"
      ? selectedDepartmentId
      : internalDeptId;

  const isAllDepartments = activeDeptId === "all";

  const currentDept = useMemo(() => {
    if (isAllDepartments) return null;
    return galleryDepartments.find((d) => d.id === activeDeptId) ?? galleryDepartments[0] ?? null;
  }, [galleryDepartments, activeDeptId, isAllDepartments]);

  const [busy, setBusy] = useState(false);
  const [uploadCount, setUploadCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewAsset, setPreviewAsset] = useState<DbMediaAsset | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Filter gallery items for selected department or all official departments
  const galleryAssets = useMemo(() => {
    if (isAllDepartments) {
      return mediaAssets.filter((asset) =>
        galleryDepartments.some((dept) => assetMatchesDepartment(asset, dept)),
      );
    }
    if (!currentDept) return [];
    return mediaAssets.filter((asset) => assetMatchesDepartment(asset, currentDept));
  }, [mediaAssets, currentDept, galleryDepartments, isAllDepartments]);

  const handleSelectDept = (deptId: string) => {
    setInternalDeptId(deptId);
    onDepartmentChange?.(deptId);
    setError(null);
    setSuccess(null);
  };

  const handleUploadFiles = async (files: FileList | File[] | null) => {
    if (!files || files.length === 0 || !currentDept) return;
    setBusy(true);
    setError(null);
    setSuccess(null);

    const fileList = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (fileList.length === 0) {
      setError("Please select valid image files (JPG, PNG, WebP, GIF, SVG).");
      setBusy(false);
      return;
    }

    setUploadCount(fileList.length);
    let uploadedCount = 0;

    try {
      for (const file of fileList) {
        // Upload to Content-GPWS Supabase Storage bucket
        const uploaded = await uploadMediaFile(file, "images");
        const baseName = file.name.replace(/\.[^.]+$/, "");
        const assetKey = `dept-${currentDept.slug}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

        // Register in media_assets table
        await cmaCreateMediaAsset({
          data: {
            accessToken,
            payload: {
              asset_key: assetKey,
              storage_path: uploaded.storagePath,
              public_url: uploaded.publicUrl,
              original_filename: uploaded.originalFilename,
              mime_type: uploaded.mimeType,
              media_kind: "image",
              folder: "departments",
              title: `${currentDept.name} - ${baseName}`,
              alt_text: `${currentDept.name} laboratory/facility image`,
              byte_size: uploaded.byteSize,
              tags: [
                "department-gallery",
                `dept:${currentDept.id}`,
                `dept-slug:${currentDept.slug}`,
              ],
              is_active: true,
            },
          },
        });
        uploadedCount++;
      }

      setSuccess(`Successfully uploaded ${uploadedCount} image(s) to ${currentDept.name} gallery.`);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload images");
    } finally {
      setBusy(false);
      setUploadCount(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (asset: DbMediaAsset, targetDept?: DbDepartment | null) => {
    const resolvedDept =
      targetDept ?? currentDept ?? galleryDepartments.find((d) => assetMatchesDepartment(asset, d));
    if (
      !confirm(
        `Are you sure you want to delete this image ("${asset.title || asset.original_filename}") from the ${resolvedDept?.name ?? "department"} gallery?\n\nThis will remove the file from Supabase Storage and database.`,
      )
    ) {
      return;
    }

    setBusy(true);
    setError(null);
    setSuccess(null);

    try {
      await cmaDeleteMediaAsset({
        data: {
          accessToken,
          id: asset.id,
        },
      });
      setSuccess("Image deleted successfully.");
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete image");
    } finally {
      setBusy(false);
    }
  };

  const handleCopyUrl = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // fallback
    }
  };

  const handleSetAsCover = async (asset: DbMediaAsset, targetDept?: DbDepartment | null) => {
    const resolvedDept =
      targetDept ?? currentDept ?? galleryDepartments.find((d) => assetMatchesDepartment(asset, d));
    if (!resolvedDept) return;
    setBusy(true);
    setError(null);
    setSuccess(null);

    try {
      await cmaUpdateDepartment({
        data: {
          accessToken,
          id: resolvedDept.id,
          payload: {
            image_asset_key: asset.asset_key || asset.public_url,
            image_alt: asset.alt_text || `${resolvedDept.name} campus view`,
          },
        },
      });
      setSuccess(`Set "${asset.title}" as primary cover image for ${resolvedDept.name}.`);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update department cover image");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Top Bar: Department Selector & Actions ── */}
      <div className="card-premium p-5 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-navy flex items-center gap-2">
              <span>🖼️</span> Department Gallery Management
            </h2>
            <p className="text-xs text-muted-foreground">
              Select any department to view photos, upload new laboratory or classroom images, and manage gallery assets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void onRefresh()}
              disabled={busy}
              className="gap-1.5"
            >
              <RefreshCw className={cn("size-3.5", busy && "animate-spin")} />
              Refresh
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={busy || !currentDept}
              className="gap-1.5 font-semibold bg-brand text-white hover:bg-brand/90"
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  {uploadCount ? `Uploading (${uploadCount})…` : "Processing…"}
                </>
              ) : (
                <>
                  <Upload className="size-4" />
                  Upload Images
                </>
              )}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => void handleUploadFiles(e.target.files)}
            />
          </div>
        </div>

        {/* Department Selector Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-3 border-t border-border">
          <Label
            htmlFor="dept-gallery-select"
            className="text-xs font-bold text-navy uppercase tracking-wider shrink-0"
          >
            Select Department:
          </Label>
          <div className="flex-1 max-w-md">
            <Select
              value={isAllDepartments ? "all" : (currentDept?.id ?? "")}
              onValueChange={handleSelectDept}
            >
              <SelectTrigger id="dept-gallery-select" className="w-full bg-surface-white font-medium">
                <SelectValue placeholder="Choose a department…" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {galleryDepartments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.id}>
                    {dept.name} ({dept.slug})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(isAllDepartments || currentDept) && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground sm:ml-auto">
              <span className="inline-flex items-center rounded-full bg-light-blue px-3 py-1 font-semibold text-navy">
                {galleryAssets.length} image{galleryAssets.length === 1 ? "" : "s"}
              </span>
              <span>· Storage: Content-GPWS</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Status Notifications ── */}
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red/30 bg-red/5 p-3 text-sm text-red">
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-50 p-3 text-sm text-emerald-800">
          <Check className="size-4 shrink-0 text-emerald-600" />
          <span>{success}</span>
        </div>
      )}

      {/* ── Drag & Drop Upload Zone ── */}
      {currentDept && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files?.length) {
              void handleUploadFiles(e.dataTransfer.files);
            }
          }}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-colors",
            isDragging
              ? "border-brand bg-light-blue/40"
              : "border-border/80 bg-surface-white/60 hover:border-brand/60 hover:bg-light-blue/10",
          )}
        >
          <div className="mx-auto flex max-w-md flex-col items-center gap-2">
            <div className="rounded-full bg-light-blue p-3 text-brand">
              <Upload className="size-6" />
            </div>
            <p className="text-sm font-semibold text-navy">
              Click to upload or drag and drop images here
            </p>
            <p className="text-xs text-muted-foreground">
              Images will be uploaded to Supabase Storage (Content-GPWS) and added to{" "}
              <strong className="text-navy">{currentDept.name}</strong> gallery.
            </p>
          </div>
        </div>
      )}

      {/* ── Gallery Preview Grid ── */}
      {(isAllDepartments || currentDept) && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-navy uppercase tracking-wider">
              {isAllDepartments ? "All Departments" : currentDept?.name} Gallery Photos ({galleryAssets.length})
            </h3>
            {galleryAssets.length > 0 && (
              <p className="text-xs text-muted-foreground">
                Click any thumbnail to preview full resolution
              </p>
            )}
          </div>

          {galleryAssets.length === 0 ? (
            <div className="card-premium flex flex-col items-center justify-center p-12 text-center">
              <div className="rounded-full bg-muted p-4 text-muted-foreground mb-3">
                <ImageIcon className="size-8" />
              </div>
              <p className="font-display text-base font-bold text-navy">
                No gallery images {isAllDepartments ? "across departments" : `for ${currentDept?.name}`} yet
              </p>
              <p className="mt-1 text-xs text-muted-foreground max-w-sm">
                {isAllDepartments
                  ? "Select a specific department above to upload laboratory, workshop, classroom, or project photos."
                  : "Upload laboratory, workshop, classroom, or project photos above to display them in this department's gallery."}
              </p>
              {currentDept && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-4 gap-1.5"
                  disabled={busy}
                >
                  <Upload className="size-3.5" />
                  Upload First Photo
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {galleryAssets.map((asset) => {
                const assetDept =
                  currentDept ?? galleryDepartments.find((d) => assetMatchesDepartment(asset, d));
                const isCover = Boolean(
                  assetDept &&
                    (assetDept.image_asset_key === asset.asset_key ||
                      assetDept.image_asset_key === asset.public_url),
                );

                return (
                  <div
                    key={asset.id}
                    className="card-premium group flex flex-col overflow-hidden border border-border bg-surface-white transition-all hover:shadow-md"
                  >
                    {/* Thumbnail Image */}
                    <div className="relative aspect-video w-full overflow-hidden bg-muted">
                      <img
                        src={asset.public_url}
                        alt={asset.alt_text || asset.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                        onClick={() => setPreviewAsset(asset)}
                        loading="lazy"
                      />
                      <button
                        type="button"
                        onClick={() => setPreviewAsset(asset)}
                        aria-label="Preview full size"
                        className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 text-white cursor-pointer"
                      >
                        <Maximize2 className="size-6 drop-shadow-md" />
                      </button>

                      {/* Size Badge */}
                      <span className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                        {formatByteSize(asset.byte_size)}
                      </span>

                      {/* Cover Badge */}
                      {isCover && (
                        <span className="absolute top-2 left-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                          ★ Cover Photo
                        </span>
                      )}
                    </div>

                    {/* Metadata */}
                    <div className="flex-1 p-3 space-y-1">
                      <p
                        className="font-display text-xs font-bold text-navy truncate"
                        title={asset.title || asset.original_filename}
                      >
                        {asset.title || asset.original_filename}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {isAllDepartments && assetDept ? `${assetDept.name} · ` : ""}
                        {new Date(asset.created_at).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>

                    {/* Actions Toolbar */}
                    <div className="border-t border-border/60 bg-muted/20 px-2 py-1.5 flex items-center justify-between gap-1 text-xs">
                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-[11px] text-muted-foreground hover:text-navy"
                          onClick={() => void handleCopyUrl(asset.public_url, asset.id)}
                          title="Copy public URL"
                        >
                          {copiedId === asset.id ? (
                            <>
                              <Check className="size-3 text-emerald-600 mr-1" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="size-3 mr-1" /> Copy URL
                            </>
                          )}
                        </Button>

                        {!isCover && assetDept && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-[11px] text-muted-foreground hover:text-brand"
                            onClick={() => void handleSetAsCover(asset, assetDept)}
                            disabled={busy}
                            title="Set as department primary cover photo"
                          >
                            <Sparkles className="size-3 mr-1" /> Set Cover
                          </Button>
                        )}
                      </div>

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-[11px] text-red hover:bg-red/10 hover:text-red"
                        onClick={() => void handleDelete(asset, assetDept)}
                        disabled={busy}
                        title="Delete image from gallery and Supabase Storage"
                      >
                        <Trash2 className="size-3" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Full Resolution Modal Preview ── */}
      <Dialog open={Boolean(previewAsset)} onOpenChange={(open) => !open && setPreviewAsset(null)}>
        <DialogContent className="max-w-3xl overflow-hidden p-0 bg-surface-white">
          {previewAsset && (
            <div>
              <div className="max-h-[70vh] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={previewAsset.public_url}
                  alt={previewAsset.alt_text || previewAsset.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-white">
                <div className="space-y-0.5">
                  <DialogTitle className="font-display text-base font-bold text-navy">
                    {previewAsset.title || previewAsset.original_filename}
                  </DialogTitle>
                  <p className="text-xs text-muted-foreground">
                    Size: {formatByteSize(previewAsset.byte_size)} · Folder: {previewAsset.folder}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-xs"
                    onClick={() => void handleCopyUrl(previewAsset.public_url, previewAsset.id)}
                  >
                    {copiedId === previewAsset.id ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                    {copiedId === previewAsset.id ? "Copied" : "Copy URL"}
                  </Button>
                  <Button asChild size="sm" variant="outline" className="gap-1.5 text-xs">
                    <a
                      href={previewAsset.public_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="size-3.5" />
                      Open Full Size
                    </a>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-red hover:bg-red/10 hover:text-red gap-1.5 text-xs"
                    onClick={() => {
                      const toDelete = previewAsset;
                      setPreviewAsset(null);
                      void handleDelete(toDelete);
                    }}
                  >
                    <Trash2 className="size-3.5" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
