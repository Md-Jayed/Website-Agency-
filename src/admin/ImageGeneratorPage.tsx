/**
 * TEMPORARY ADMIN HELPER — DO NOT PUBLISH TO PRODUCTION.
 * Delete the entire `src/admin/` folder and remove the `/admin/image-generator`
 * route from `src/App.tsx` before publishing the live website.
 *
 * Notice: No secret API keys exist in this file. Live Gemini image generation
 * (`gemini-3.1-flash-lite-image`) requires a paid API key in AI Studio, so this
 * temporary page works offline/client-side as a complete Prompt, Preview, Upload,
 * Rename & Structured ZIP Packager for all 78 slots from `src/data/demoImages.ts`.
 */

import { useMemo, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { Link } from 'react-router-dom';
import JSZip from 'jszip';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileArchive,
  FileJson,
  FileText,
  Image as ImageIcon,
  RotateCcw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DEMO_GROUP_LABELS,
  DEMO_GROUP_ORDER,
  DEMO_IMAGE_PROMPT_SLOTS,
  type DemoGroup,
  type ImagePromptSlot,
} from './demoImagePrompts';
import type { DemoImageKey } from '../data/demoImages';

interface UploadedSlotAsset {
  dataUrl: string;
  blob: Blob;
  originalName: string;
  sizeBytes: number;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function aspectBoxClass(ratio: ImagePromptSlot['aspectRatio']): string {
  switch (ratio) {
    case '16:9':
      return 'aspect-[16/9]';
    case '3:4':
      return 'aspect-[3/4]';
    case '4:5':
      return 'aspect-[4/5]';
    case '4:3':
      return 'aspect-[4/3]';
    default:
      return 'aspect-square';
  }
}

export function ImageGeneratorPage() {
  const [activeGroup, setActiveGroup] = useState<'all' | DemoGroup>('all');
  const [search, setSearch] = useState('');
  const [showPlaceholders, setShowPlaceholders] = useState(true);
  const [customPrompts, setCustomPrompts] = useState<Partial<Record<DemoImageKey, string>>>({});
  const [uploaded, setUploaded] = useState<Partial<Record<DemoImageKey, UploadedSlotAsset>>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [dragKey, setDragKey] = useState<DemoImageKey | null>(null);
  const [zipping, setZipping] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputsRef = useRef<Partial<Record<DemoImageKey, HTMLInputElement | null>>>({});

  const totalSlots = DEMO_IMAGE_PROMPT_SLOTS.length;
  const uploadedCount = Object.keys(uploaded).length;
  const progressPercent = Math.round((uploadedCount / totalSlots) * 100);

  const filteredSlots = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DEMO_IMAGE_PROMPT_SLOTS.filter((slot) => {
      if (activeGroup !== 'all' && slot.demo !== activeGroup) return false;
      if (!q) return true;
      return (
        slot.key.toLowerCase().includes(q) ||
        slot.label.toLowerCase().includes(q) ||
        slot.targetFile.toLowerCase().includes(q) ||
        slot.demo.toLowerCase().includes(q)
      );
    });
  }, [activeGroup, search]);

  const countByGroup = useMemo(() => {
    const counts: Record<DemoGroup, { total: number; done: number }> = {
      honey: { total: 0, done: 0 },
      fashion: { total: 0, done: 0 },
      restaurant: { total: 0, done: 0 },
      gym: { total: 0, done: 0 },
      clinic: { total: 0, done: 0 },
      agency: { total: 0, done: 0 },
      personal: { total: 0, done: 0 },
      coaching: { total: 0, done: 0 },
      portfolio: { total: 0, done: 0 },
    };
    for (const slot of DEMO_IMAGE_PROMPT_SLOTS) {
      counts[slot.demo].total += 1;
      if (uploaded[slot.key]) counts[slot.demo].done += 1;
    }
    return counts;
  }, [uploaded]);

  const getPrompt = (slot: ImagePromptSlot) => customPrompts[slot.key] ?? slot.prompt;

  const flashCopied = (id: string, msg?: string) => {
    setCopiedKey(id);
    if (msg) setStatusMessage(msg);
    window.setTimeout(() => setCopiedKey((prev) => (prev === id ? null : prev)), 1800);
  };

  const handleCopyPrompt = async (slot: ImagePromptSlot) => {
    try {
      await navigator.clipboard.writeText(getPrompt(slot));
      flashCopied(slot.key);
    } catch {
      setStatusError('Could not access clipboard. Select the prompt text and copy it manually.');
    }
  };

  const handleCopyAllPrompts = async () => {
    const lines = DEMO_IMAGE_PROMPT_SLOTS.map(
      (slot, i) =>
        `[${i + 1}/${totalSlots}] ${slot.targetFile} (${slot.aspectRatio}, ${slot.kind})\n${getPrompt(slot)}`,
    );
    try {
      await navigator.clipboard.writeText(lines.join('\n\n'));
      flashCopied('all', `Copied all ${totalSlots} prompts to clipboard.`);
    } catch {
      setStatusError('Clipboard copy failed. Use "Download prompts JSON" instead.');
    }
  };

  const handleDownloadPromptsJson = () => {
    const payload = DEMO_IMAGE_PROMPT_SLOTS.map((slot) => ({
      key: slot.key,
      demo: slot.demo,
      targetFile: slot.zipPath,
      aspectRatio: slot.aspectRatio,
      kind: slot.kind,
      prompt: getPrompt(slot),
    }));
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    triggerDownload(blob, 'demo-image-prompts.json');
    setStatusMessage('Downloaded demo-image-prompts.json.');
  };

  const handleDownloadPromptsTxt = () => {
    const content = DEMO_IMAGE_PROMPT_SLOTS.map(
      (slot, i) =>
        `#${i + 1} | ${slot.zipPath} | Aspect: ${slot.aspectRatio} | Style: ${slot.kind}\n${getPrompt(slot)}`,
    ).join('\n\n----------------------------------------\n\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    triggerDownload(blob, 'demo-image-prompts.txt');
    setStatusMessage('Downloaded demo-image-prompts.txt.');
  };

  const readFileIntoSlot = (slot: ImagePromptSlot, file: File) => {
    setStatusError(null);
    if (!file.type.startsWith('image/')) {
      setStatusError(`"${file.name}" is not an image file. Please drop a JPG, PNG, or WebP image.`);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') return;
      setUploaded((prev) => ({
        ...prev,
        [slot.key]: {
          dataUrl: result,
          blob: file,
          originalName: file.name,
          sizeBytes: file.size,
        },
      }));
      setStatusMessage(`Loaded "${file.name}" into ${slot.targetFile}.`);
    };
    reader.onerror = () => {
      setStatusError(`Could not read "${file.name}". Please try selecting it again.`);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (slot: ImagePromptSlot, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) readFileIntoSlot(slot, file);
    e.target.value = '';
  };

  const handleDrop = (slot: ImagePromptSlot, e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setDragKey(null);
    const file = e.dataTransfer.files?.[0];
    if (file) readFileIntoSlot(slot, file);
  };

  const handleRemoveAsset = (key: DemoImageKey) => {
    setUploaded((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleDownloadSingle = (slot: ImagePromptSlot) => {
    const asset = uploaded[slot.key];
    if (!asset) return;
    const baseName = slot.targetFile.split('/').pop() || `${slot.key}.jpg`;
    triggerDownload(asset.blob, baseName);
  };

  const handleDownloadZip = async () => {
    if (uploadedCount === 0) {
      setStatusError('Upload at least one image first before downloading the ZIP archive.');
      return;
    }
    setZipping(true);
    setStatusError(null);
    try {
      const zip = new JSZip();
      for (const slot of DEMO_IMAGE_PROMPT_SLOTS) {
        const asset = uploaded[slot.key];
        if (!asset) continue;
        zip.file(slot.zipPath, asset.blob);
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      triggerDownload(blob, 'demo-images-pack.zip');
      setStatusMessage(
        `Downloaded ZIP with ${uploadedCount} image${uploadedCount === 1 ? '' : 's'} keeping the demo-images/ folder structure.`,
      );
    } catch {
      setStatusError('Failed to create the ZIP archive. Please try downloading files individually.');
    } finally {
      setZipping(false);
    }
  };

  const handleResetPrompt = (slot: ImagePromptSlot) => {
    setCustomPrompts((prev) => {
      const next = { ...prev };
      delete next[slot.key];
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#111827] font-['DM_Sans',sans-serif]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-black/8 bg-[#111827] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
            <div>
              <h1 className="text-sm font-semibold tracking-tight sm:text-base">
                Demo Image Asset Workbench
              </h1>
              <p className="text-[11px] text-white/65">
                Temporary internal helper · Delete before production publish
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAllPrompts}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
            >
              {copiedKey === 'all' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              Copy All Prompts
            </button>
            <button
              type="button"
              onClick={handleDownloadPromptsTxt}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              TXT
            </button>
            <button
              type="button"
              onClick={handleDownloadPromptsJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
            >
              <FileJson className="h-3.5 w-3.5" />
              JSON
            </button>
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={zipping || uploadedCount === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#047857] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              <FileArchive className="h-3.5 w-3.5" />
              {zipping ? 'Packing ZIP...' : `Download ZIP (${uploadedCount}/${totalSlots})`}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Paid API key notice */}
        <div className="mb-6 rounded-2xl border border-amber-300/70 bg-amber-50 p-4 text-amber-950 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div className="space-y-1 text-sm leading-relaxed">
                <p className="font-semibold">
                  Automatic Gemini generation is paused (paid API key declined)
                </p>
                <p className="text-amber-900/85">
                  Gemini image generation models (<code className="rounded bg-amber-100 px-1 py-0.5 text-xs">gemini-3.1-flash-lite-image</code>) require a paid API key in AI Studio, so no paid API calls are wired up here. Use this page to copy tailored, brand-free prompts for all 78 slots (ordered honey → fashion → restaurant → rest), drop in your generated images, preview them, and download either individual renamed files or one structured <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">demo-images/</code> ZIP.
                </p>
              </div>
            </div>
            <div className="shrink-0 rounded-xl bg-white/80 px-3.5 py-2 text-xs font-medium text-amber-900 border border-amber-200">
              Reminder: remove <code className="font-semibold">/admin/image-generator</code> before publishing
            </div>
          </div>
        </div>

        {/* Status messages */}
        {statusError && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
            <span>{statusError}</span>
            <button
              type="button"
              onClick={() => setStatusError(null)}
              className="text-red-600 hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
        {statusMessage && !statusError && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              className="text-emerald-700 hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Progress + controls */}
        <section className="mb-6 rounded-2xl border border-black/8 bg-white p-4 shadow-xs sm:p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Asset pack progress
              </p>
              <p className="mt-0.5 text-lg font-bold text-gray-900">
                {uploadedCount} of {totalSlots} slots filled{' '}
                <span className="text-sm font-medium text-gray-500">({progressPercent}%)</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showPlaceholders}
                  onChange={(e) => setShowPlaceholders(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-[#111827]"
                />
                Show current SVG placeholder
              </label>

              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search key or file..."
                  className="w-48 rounded-lg border border-gray-200 bg-gray-50 py-1.5 pl-8 pr-3 text-xs text-gray-900 outline-none focus:border-gray-400 focus:bg-white sm:w-56"
                />
              </div>
            </div>
          </div>

          <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-[#059669] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Demo filter tabs */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                activeGroup === 'all'
                  ? 'bg-[#111827] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({uploadedCount}/{totalSlots})
            </button>
            {DEMO_GROUP_ORDER.map((group) => {
              const stat = countByGroup[group];
              const isSelected = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveGroup(group)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#111827] text-white'
                      : stat.done === stat.total && stat.total > 0
                        ? 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {DEMO_GROUP_LABELS[group]} ({stat.done}/{stat.total})
                </button>
              );
            })}
          </div>
        </section>

        {/* Slot Grid */}
        {filteredSlots.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center text-sm text-gray-500">
            No image slots match your filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredSlots.map((slot) => {
              const asset = uploaded[slot.key];
              const promptValue = getPrompt(slot);
              const isModified = customPrompts[slot.key] !== undefined;
              const isDragActive = dragKey === slot.key;

              return (
                <article
                  key={slot.key}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragKey(slot.key);
                  }}
                  onDragLeave={() => setDragKey((prev) => (prev === slot.key ? null : prev))}
                  onDrop={(e) => handleDrop(slot, e)}
                  className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-xs transition ${
                    isDragActive
                      ? 'border-[#059669] ring-2 ring-[#059669]/25'
                      : asset
                        ? 'border-emerald-300'
                        : 'border-black/8'
                  }`}
                >
                  {/* Top metadata */}
                  <div className="flex items-start justify-between gap-2 border-b border-gray-100 px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-900">
                        {slot.label}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-gray-500">
                        {slot.targetFile}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-gray-700">
                        {slot.aspectRatio}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                          slot.kind === 'illustration'
                            ? 'bg-violet-100 text-violet-800'
                            : 'bg-sky-100 text-sky-800'
                        }`}
                      >
                        {slot.kind}
                      </span>
                    </div>
                  </div>

                  {/* Preview / Drop area */}
                  <div className="bg-gray-50 p-3">
                    <div
                      className={`relative mx-auto w-full max-w-[320px] overflow-hidden rounded-xl border ${
                        isDragActive
                          ? 'border-dashed border-[#059669] bg-emerald-50/50'
                          : 'border-gray-200 bg-white'
                      } ${aspectBoxClass(slot.aspectRatio)}`}
                    >
                      {asset ? (
                        <img
                          src={asset.dataUrl}
                          alt={slot.label}
                          className="h-full w-full object-cover"
                        />
                      ) : showPlaceholders ? (
                        <img
                          src={slot.currentPath}
                          alt={`${slot.label} current placeholder`}
                          className="h-full w-full object-cover opacity-85"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-gray-400">
                          <ImageIcon className="h-6 w-6" />
                          <span className="text-[11px]">Drop generated image here</span>
                        </div>
                      )}

                      {asset && (
                        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-semibold text-white shadow-xs">
                          <Check className="h-3 w-3" />
                          Ready · {formatBytes(asset.sizeBytes)}
                        </span>
                      )}
                      {!asset && showPlaceholders && (
                        <span className="absolute left-2 top-2 rounded bg-black/65 px-1.5 py-0.5 text-[10px] font-medium text-white">
                          Placeholder SVG
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Editable prompt */}
                  <div className="flex flex-1 flex-col gap-2.5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-gray-400">
                        key: {slot.key}
                      </span>
                      {isModified && (
                        <button
                          type="button"
                          onClick={() => handleResetPrompt(slot)}
                          className="inline-flex items-center gap-1 text-[10px] font-medium text-gray-500 hover:text-gray-800 cursor-pointer"
                        >
                          <RotateCcw className="h-2.5 w-2.5" />
                          Reset prompt
                        </button>
                      )}
                    </div>

                    <textarea
                      value={promptValue}
                      onChange={(e) =>
                        setCustomPrompts((prev) => ({
                          ...prev,
                          [slot.key]: e.target.value,
                        }))
                      }
                      rows={4}
                      aria-label={`Prompt for ${slot.label}`}
                      className="w-full resize-y rounded-lg border border-gray-200 bg-gray-50 p-2.5 text-xs leading-relaxed text-gray-800 outline-none focus:border-gray-400 focus:bg-white"
                    />

                    {/* Actions */}
                    <input
                      ref={(el) => {
                        fileInputsRef.current[slot.key] = el;
                      }}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleFileChange(slot, e)}
                      className="hidden"
                    />

                    <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(slot)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs font-medium text-gray-800 transition hover:bg-gray-50 cursor-pointer"
                      >
                        {copiedKey === slot.key ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Prompt
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputsRef.current[slot.key]?.click()}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#111827] px-2.5 py-2 text-xs font-medium text-white transition hover:bg-black cursor-pointer"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        {asset ? 'Replace' : 'Upload'}
                      </button>

                      {asset && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDownloadSingle(slot)}
                            title={`Download as ${slot.targetFile.split('/').pop()}`}
                            className="inline-flex items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-700 transition hover:bg-emerald-100 cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveAsset(slot.key)}
                            title="Remove uploaded image"
                            className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
