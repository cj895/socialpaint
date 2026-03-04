import { useState, useCallback, useMemo, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { useStyleDNA } from '@/hooks/useStyleDNA'
import { useAuth } from '@/hooks/useAuth'
import { cn, generateId } from '@/lib/utils'
import type { DesignElement, Platform } from '@/types'
import { PLATFORMS } from '@/types'
import {
  Type,
  Square,
  Minus,
  Image,
  Palette,
  ZoomIn,
  ZoomOut,
  Save,
  Eye,
  Plus,
  Trash2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  ChevronDown,
  Check,
  X,
  Sparkles,
} from 'lucide-react'

// ─── Brand color palette ────────────────────────────────────────────────────
const BRAND_COLORS = [
  '#001B42', '#0047AB', '#00C2FF', '#D2FF00',
  '#FFFFFF', '#F1F5F9', '#1E293B', '#EF4444',
  '#F97316', '#22C55E', '#8B5CF6', '#EC4899',
]

const FONT_OPTIONS = [
  'Inter', 'Roboto', 'Open Sans', 'Montserrat', 'Poppins',
  'Lato', 'Playfair Display', 'Merriweather', 'Source Sans Pro', 'Raleway',
]

// ─── Helpers ────────────────────────────────────────────────────────────────
function formatTimestamp(): string {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`
}

function clampZoom(z: number): number {
  return Math.max(25, Math.min(200, z))
}

// ─── Component ──────────────────────────────────────────────────────────────
export default function DesignStudio() {
  const { getObservations, updateFromDesign } = useStyleDNA()
  const { user } = useAuth()

  // Canvas state
  const [canvasName, setCanvasName] = useState('Untitled Design')
  const [format, setFormat] = useState<Platform>('instagram')
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF')
  const [zoom, setZoom] = useState(100)
  const [elements, setElements] = useState<DesignElement[]>([])
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null)

  // Observations
  const [observations, setObservations] = useState<{ text: string; time: string }[]>([])
  const observationsEndRef = useRef<HTMLDivElement>(null)

  // Dialogs / toasts
  const [showPublishDialog, setShowPublishDialog] = useState(false)
  const [addToStyleDNA, setAddToStyleDNA] = useState(true)
  const [markBrandApproved, setMarkBrandApproved] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  // Format selector dropdown
  const [showFormatDropdown, setShowFormatDropdown] = useState(false)

  // Derived
  const selectedElement = useMemo(
    () => elements.find((el) => el.id === selectedElementId) ?? null,
    [elements, selectedElementId],
  )
  const platformConfig = PLATFORMS[format]

  // ── Observation updates ─────────────────────────────────────────────────
  useEffect(() => {
    if (elements.length === 0 && backgroundColor === '#FFFFFF') return
    const raw = getObservations(elements, backgroundColor)
    const stamped = raw.map((text) => ({ text, time: formatTimestamp() }))
    setObservations(stamped)
  }, [elements, backgroundColor, getObservations])

  useEffect(() => {
    observationsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [observations])

  // ── Element CRUD ────────────────────────────────────────────────────────
  const addElement = useCallback(
    (type: DesignElement['type']) => {
      const base = {
        id: generateId(),
        type,
        x: 40,
        y: 40 + elements.length * 30,
        zIndex: elements.length + 1,
        opacity: 1,
      }

      let el: DesignElement
      switch (type) {
        case 'text':
          el = {
            ...base,
            width: 400,
            height: 48,
            content: 'Your text here',
            fontSize: 32,
            fontFamily: 'Inter',
            fontWeight: 700,
            color: '#001B42',
            textAlign: 'center',
          }
          break
        case 'shape':
          el = {
            ...base,
            width: 200,
            height: 200,
            backgroundColor: '#0047AB',
            borderRadius: 12,
          }
          break
        case 'divider':
          el = {
            ...base,
            width: 600,
            height: 4,
            backgroundColor: '#001B42',
            borderRadius: 2,
          }
          break
        case 'logo':
          el = {
            ...base,
            width: 160,
            height: 160,
            backgroundColor: '#F1F5F9',
            borderRadius: 16,
            content: 'LOGO',
            color: '#94A3B8',
            fontSize: 18,
            fontFamily: 'Inter',
            fontWeight: 600,
            textAlign: 'center',
          }
          break
        default:
          return
      }

      setElements((prev) => [...prev, el])
      setSelectedElementId(el.id)
    },
    [elements.length],
  )

  const updateElement = useCallback(
    (id: string, updates: Partial<DesignElement>) => {
      setElements((prev) =>
        prev.map((el) => (el.id === id ? { ...el, ...updates } : el)),
      )
    },
    [],
  )

  const deleteElement = useCallback(
    (id: string) => {
      setElements((prev) => prev.filter((el) => el.id !== id))
      if (selectedElementId === id) setSelectedElementId(null)
    },
    [selectedElementId],
  )

  // ── Publish / Save ──────────────────────────────────────────────────────
  const handlePublish = useCallback(() => {
    if (addToStyleDNA) {
      updateFromDesign(elements, backgroundColor)
    }
    setShowPublishDialog(false)
    setToast('Design saved and AI trained successfully!')
    setTimeout(() => setToast(null), 3500)
  }, [addToStyleDNA, elements, backgroundColor, updateFromDesign])

  // ── Canvas scale ────────────────────────────────────────────────────────
  const canvasScale = useMemo(() => {
    const maxW = 720
    const maxH = 520
    const scaleW = maxW / platformConfig.width
    const scaleH = maxH / platformConfig.height
    const fitScale = Math.min(scaleW, scaleH)
    return fitScale * (zoom / 100)
  }, [platformConfig, zoom])

  // ── Dragging ────────────────────────────────────────────────────────────
  const dragRef = useRef<{ id: string; startX: number; startY: number; elX: number; elY: number } | null>(null)

  const handleCanvasMouseDown = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as HTMLElement
      const elId = target.getAttribute('data-element-id')
      if (elId) {
        setSelectedElementId(elId)
        const el = elements.find((x) => x.id === elId)
        if (el) {
          dragRef.current = { id: elId, startX: e.clientX, startY: e.clientY, elX: el.x, elY: el.y }
        }
      } else {
        setSelectedElementId(null)
      }
    },
    [elements],
  )

  const handleCanvasMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!dragRef.current) return
      const dx = (e.clientX - dragRef.current.startX) / canvasScale
      const dy = (e.clientY - dragRef.current.startY) / canvasScale
      updateElement(dragRef.current.id, {
        x: Math.round(dragRef.current.elX + dx),
        y: Math.round(dragRef.current.elY + dy),
      })
    },
    [canvasScale, updateElement],
  )

  const handleCanvasMouseUp = useCallback(() => {
    dragRef.current = null
  }, [])

  // ──────────────────────────────────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-screen bg-gray-100 select-none overflow-hidden">
      {/* ── TOP TOOLBAR ─────────────────────────────────────────────── */}
      <header className="h-14 flex items-center justify-between px-4 bg-white border-b border-gray-200 shrink-0 z-30">
        {/* Left: name + format */}
        <div className="flex items-center gap-3">
          <Input
            value={canvasName}
            onChange={(e) => setCanvasName(e.target.value)}
            className="w-52 h-8 text-sm font-medium border-transparent hover:border-gray-300 focus:border-blue-bright"
          />

          {/* Format selector */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={() => setShowFormatDropdown(!showFormatDropdown)}
            >
              {platformConfig.name}
              <span className="text-xs text-gray-400">
                {platformConfig.width}x{platformConfig.height}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
            </Button>
            {showFormatDropdown && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1">
                {(Object.entries(PLATFORMS) as [Platform, typeof platformConfig][]).map(
                  ([key, cfg]) =>
                    key !== 'custom' && (
                      <button
                        key={key}
                        className={cn(
                          'w-full px-3 py-2 text-left text-sm flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer',
                          format === key && 'bg-blue-50 text-blue-600',
                        )}
                        onClick={() => {
                          setFormat(key)
                          setShowFormatDropdown(false)
                        }}
                      >
                        <span className="font-medium">{cfg.name}</span>
                        <span className="text-xs text-gray-400">
                          {cfg.width}x{cfg.height}
                        </span>
                      </button>
                    ),
                )}
              </div>
            )}
          </div>
        </div>

        {/* Center: zoom */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setZoom((z) => clampZoom(z - 10))}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-xs text-gray-500 w-10 text-center font-mono">{zoom}%</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setZoom((z) => clampZoom(z + 10))}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Save className="h-3.5 w-3.5" />
            Save Draft
          </Button>
          <Button
            variant="lime"
            size="sm"
            className="gap-1.5"
            onClick={() => setShowPublishDialog(true)}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Publish & Train AI
          </Button>
        </div>
      </header>

      {/* ── MAIN AREA ───────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* ── LEFT PANEL ───────────────────────────────────────────── */}
        <aside className="w-[280px] bg-white border-r border-gray-200 flex flex-col shrink-0 overflow-y-auto">
          {/* Element palette */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Add Elements
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {([
                { type: 'text' as const, icon: Type, label: 'Text' },
                { type: 'shape' as const, icon: Square, label: 'Shape' },
                { type: 'divider' as const, icon: Minus, label: 'Divider' },
                { type: 'logo' as const, icon: Image, label: 'Logo' },
              ]).map(({ type, icon: Icon, label }) => (
                <button
                  key={type}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all cursor-pointer group"
                  onClick={() => addElement(type)}
                >
                  <Icon className="h-5 w-5 text-gray-500 group-hover:text-blue-600 transition-colors" />
                  <span className="text-xs font-medium text-gray-600 group-hover:text-blue-600 transition-colors">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              <div className="flex items-center gap-1.5">
                <Palette className="h-3.5 w-3.5" />
                Brand Colors
              </div>
            </h3>
            <div className="grid grid-cols-6 gap-1.5">
              {BRAND_COLORS.map((c) => (
                <button
                  key={c}
                  className={cn(
                    'w-8 h-8 rounded-md border-2 transition-all cursor-pointer hover:scale-110',
                    backgroundColor === c
                      ? 'border-blue-500 ring-2 ring-blue-200'
                      : 'border-gray-200',
                  )}
                  style={{ backgroundColor: c }}
                  title={c}
                  onClick={() => {
                    if (selectedElement) {
                      if (selectedElement.type === 'text') {
                        updateElement(selectedElement.id, { color: c })
                      } else {
                        updateElement(selectedElement.id, { backgroundColor: c })
                      }
                    }
                  }}
                />
              ))}
            </div>
            <div className="mt-3">
              <label className="text-xs text-gray-500 block mb-1">Canvas Background</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="w-8 h-8 rounded border-0 cursor-pointer"
                />
                <Input
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="h-7 text-xs font-mono flex-1"
                />
              </div>
            </div>
          </div>

          {/* Selected element properties */}
          {selectedElement && (
            <div className="p-4 flex-1">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {selectedElement.type === 'text'
                    ? 'Text Properties'
                    : selectedElement.type === 'shape'
                      ? 'Shape Properties'
                      : selectedElement.type === 'divider'
                        ? 'Divider Properties'
                        : 'Logo Placeholder'}
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-gray-400 hover:text-red-500"
                  onClick={() => deleteElement(selectedElement.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="space-y-3">
                {/* Position */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase">X</label>
                    <Input
                      type="number"
                      value={selectedElement.x}
                      onChange={(e) =>
                        updateElement(selectedElement.id, { x: Number(e.target.value) })
                      }
                      className="h-7 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase">Y</label>
                    <Input
                      type="number"
                      value={selectedElement.y}
                      onChange={(e) =>
                        updateElement(selectedElement.id, { y: Number(e.target.value) })
                      }
                      className="h-7 text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase">Width</label>
                    <Input
                      type="number"
                      value={selectedElement.width}
                      onChange={(e) =>
                        updateElement(selectedElement.id, { width: Number(e.target.value) })
                      }
                      className="h-7 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase">Height</label>
                    <Input
                      type="number"
                      value={selectedElement.height}
                      onChange={(e) =>
                        updateElement(selectedElement.id, { height: Number(e.target.value) })
                      }
                      className="h-7 text-xs"
                    />
                  </div>
                </div>

                {/* Color for non-text */}
                {selectedElement.type !== 'text' && (
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase">Fill Color</label>
                    <div className="flex items-center gap-2 mt-0.5">
                      <input
                        type="color"
                        value={selectedElement.backgroundColor ?? '#0047AB'}
                        onChange={(e) =>
                          updateElement(selectedElement.id, { backgroundColor: e.target.value })
                        }
                        className="w-7 h-7 rounded border-0 cursor-pointer"
                      />
                      <Input
                        value={selectedElement.backgroundColor ?? ''}
                        onChange={(e) =>
                          updateElement(selectedElement.id, { backgroundColor: e.target.value })
                        }
                        className="h-7 text-xs font-mono flex-1"
                      />
                    </div>
                  </div>
                )}

                {/* Border radius for shape / divider */}
                {(selectedElement.type === 'shape' || selectedElement.type === 'divider') && (
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase">Border Radius</label>
                    <Input
                      type="number"
                      value={selectedElement.borderRadius ?? 0}
                      onChange={(e) =>
                        updateElement(selectedElement.id, {
                          borderRadius: Number(e.target.value),
                        })
                      }
                      className="h-7 text-xs"
                    />
                  </div>
                )}

                {/* Text-specific */}
                {selectedElement.type === 'text' && (
                  <>
                    <div>
                      <label className="text-[10px] text-gray-400 uppercase">Content</label>
                      <Input
                        value={selectedElement.content ?? ''}
                        onChange={(e) =>
                          updateElement(selectedElement.id, { content: e.target.value })
                        }
                        className="h-7 text-xs"
                      />
                    </div>

                    {/* Font family */}
                    <div>
                      <label className="text-[10px] text-gray-400 uppercase">Font Family</label>
                      <select
                        value={selectedElement.fontFamily ?? 'Inter'}
                        onChange={(e) =>
                          updateElement(selectedElement.id, { fontFamily: e.target.value })
                        }
                        className="w-full h-7 text-xs border border-gray-300 rounded-md px-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-bright"
                      >
                        {FONT_OPTIONS.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Font size + weight */}
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-gray-400 uppercase">Size</label>
                        <Input
                          type="number"
                          value={selectedElement.fontSize ?? 16}
                          onChange={(e) =>
                            updateElement(selectedElement.id, {
                              fontSize: Number(e.target.value),
                            })
                          }
                          className="h-7 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-400 uppercase">Weight</label>
                        <select
                          value={selectedElement.fontWeight ?? 400}
                          onChange={(e) =>
                            updateElement(selectedElement.id, {
                              fontWeight: Number(e.target.value),
                            })
                          }
                          className="w-full h-7 text-xs border border-gray-300 rounded-md px-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-bright"
                        >
                          {[300, 400, 500, 600, 700, 800, 900].map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Text color */}
                    <div>
                      <label className="text-[10px] text-gray-400 uppercase">Text Color</label>
                      <div className="flex items-center gap-2 mt-0.5">
                        <input
                          type="color"
                          value={selectedElement.color ?? '#001B42'}
                          onChange={(e) =>
                            updateElement(selectedElement.id, { color: e.target.value })
                          }
                          className="w-7 h-7 rounded border-0 cursor-pointer"
                        />
                        <Input
                          value={selectedElement.color ?? ''}
                          onChange={(e) =>
                            updateElement(selectedElement.id, { color: e.target.value })
                          }
                          className="h-7 text-xs font-mono flex-1"
                        />
                      </div>
                    </div>

                    {/* Alignment */}
                    <div>
                      <label className="text-[10px] text-gray-400 uppercase">Alignment</label>
                      <div className="flex gap-1 mt-0.5">
                        {([
                          { value: 'left' as const, icon: AlignLeft },
                          { value: 'center' as const, icon: AlignCenter },
                          { value: 'right' as const, icon: AlignRight },
                        ]).map(({ value, icon: AlignIcon }) => (
                          <button
                            key={value}
                            className={cn(
                              'flex items-center justify-center h-7 w-8 rounded border transition-colors cursor-pointer',
                              selectedElement.textAlign === value
                                ? 'bg-blue-50 border-blue-300 text-blue-600'
                                : 'border-gray-200 text-gray-500 hover:bg-gray-50',
                            )}
                            onClick={() =>
                              updateElement(selectedElement.id, { textAlign: value })
                            }
                          >
                            <AlignIcon className="h-3.5 w-3.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Empty state for properties */}
          {!selectedElement && (
            <div className="flex-1 flex items-center justify-center p-4">
              <p className="text-xs text-gray-400 text-center leading-relaxed">
                Select an element on the canvas to edit its properties, or add a new element above.
              </p>
            </div>
          )}
        </aside>

        {/* ── CENTER CANVAS ────────────────────────────────────────── */}
        <main className="flex-1 flex items-center justify-center bg-gray-100 overflow-hidden relative">
          {/* Checkerboard-ish pattern behind canvas */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'radial-gradient(circle, #000 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Canvas container */}
          <div
            className="relative shadow-2xl transition-transform duration-200"
            style={{
              width: platformConfig.width * canvasScale,
              height: platformConfig.height * canvasScale,
            }}
            onMouseDown={handleCanvasMouseDown}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            onMouseLeave={handleCanvasMouseUp}
          >
            {/* Scaled inner */}
            <div
              className="origin-top-left"
              style={{
                width: platformConfig.width,
                height: platformConfig.height,
                transform: `scale(${canvasScale})`,
                backgroundColor,
              }}
            >
              {/* Elements */}
              {elements.map((el) => {
                const isSelected = el.id === selectedElementId
                const baseStyle: React.CSSProperties = {
                  position: 'absolute',
                  left: el.x,
                  top: el.y,
                  width: el.width,
                  height: el.height,
                  zIndex: el.zIndex,
                  opacity: el.opacity ?? 1,
                  cursor: 'move',
                  boxSizing: 'border-box',
                }

                if (isSelected) {
                  baseStyle.outline = '2px solid #3B82F6'
                  baseStyle.outlineOffset = '2px'
                }

                if (el.type === 'text') {
                  return (
                    <div
                      key={el.id}
                      data-element-id={el.id}
                      style={{
                        ...baseStyle,
                        fontFamily: el.fontFamily ?? 'Inter',
                        fontSize: el.fontSize ?? 16,
                        fontWeight: el.fontWeight ?? 400,
                        color: el.color ?? '#000000',
                        textAlign: (el.textAlign as React.CSSProperties['textAlign']) ?? 'left',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent:
                          el.textAlign === 'center'
                            ? 'center'
                            : el.textAlign === 'right'
                              ? 'flex-end'
                              : 'flex-start',
                        lineHeight: 1.3,
                        userSelect: 'none',
                        overflow: 'hidden',
                      }}
                    >
                      {el.content}
                    </div>
                  )
                }

                if (el.type === 'shape') {
                  return (
                    <div
                      key={el.id}
                      data-element-id={el.id}
                      style={{
                        ...baseStyle,
                        backgroundColor: el.backgroundColor ?? '#0047AB',
                        borderRadius: el.borderRadius ?? 0,
                      }}
                    />
                  )
                }

                if (el.type === 'divider') {
                  return (
                    <div
                      key={el.id}
                      data-element-id={el.id}
                      style={{
                        ...baseStyle,
                        backgroundColor: el.backgroundColor ?? '#001B42',
                        borderRadius: el.borderRadius ?? 0,
                      }}
                    />
                  )
                }

                if (el.type === 'logo') {
                  return (
                    <div
                      key={el.id}
                      data-element-id={el.id}
                      style={{
                        ...baseStyle,
                        backgroundColor: el.backgroundColor ?? '#F1F5F9',
                        borderRadius: el.borderRadius ?? 16,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px dashed #CBD5E1',
                        userSelect: 'none',
                      }}
                    >
                      <Image
                        className="h-8 w-8 text-gray-400 mb-1"
                        style={{ pointerEvents: 'none' }}
                      />
                      <span
                        style={{
                          fontSize: el.fontSize ?? 14,
                          fontWeight: el.fontWeight ?? 600,
                          color: el.color ?? '#94A3B8',
                          fontFamily: el.fontFamily ?? 'Inter',
                          pointerEvents: 'none',
                        }}
                      >
                        {el.content ?? 'LOGO'}
                      </span>
                    </div>
                  )
                }

                return null
              })}

              {/* Empty state */}
              {elements.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 pointer-events-none">
                  <Plus className="h-10 w-10 mb-2 opacity-40" />
                  <p className="text-sm font-medium">Start designing</p>
                  <p className="text-xs mt-1 opacity-70">Add elements from the left panel</p>
                </div>
              )}
            </div>
          </div>

          {/* Canvas info badge */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full px-3 py-1 text-[11px] text-gray-500 font-mono">
            {platformConfig.width} x {platformConfig.height} &middot; {platformConfig.aspectRatio}
          </div>
        </main>

        {/* ── RIGHT PANEL: AI OBSERVATION ──────────────────────────── */}
        <aside className="w-[300px] bg-white border-l border-gray-200 flex flex-col shrink-0">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <Eye className="h-4 w-4 text-gray-700" />
              <h2 className="text-sm font-semibold text-gray-900">AI is watching</h2>
              <span className="relative flex h-2.5 w-2.5 ml-auto">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
            </div>
            <p className="text-xs text-gray-500">
              Every design choice strengthens your Style DNA
            </p>
          </div>

          {/* Confidence boost */}
          <div className="mx-4 mt-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg px-3 py-2 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600 shrink-0" />
            <span className="text-xs font-semibold text-blue-700">+2% Style DNA</span>
            <span className="text-[10px] text-blue-500 ml-auto">per design</span>
          </div>

          {/* Observations list */}
          <div className="flex-1 overflow-y-auto px-4 py-3">
            {observations.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <Eye className="h-8 w-8 mb-2 opacity-40" />
                <p className="text-xs text-center leading-relaxed">
                  Start adding elements and the AI will observe your design patterns in real-time.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {observations.map((obs, i) => (
                  <Card
                    key={i}
                    className="p-2.5 border-gray-100 hover:border-gray-200 transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <div className="mt-0.5 h-5 w-5 rounded bg-blue-50 flex items-center justify-center shrink-0">
                        {obs.text.startsWith('Color') || obs.text.startsWith('Background') ? (
                          <Palette className="h-3 w-3 text-blue-600" />
                        ) : obs.text.startsWith('Font') ? (
                          <Bold className="h-3 w-3 text-blue-600" />
                        ) : obs.text.startsWith('Layout') ? (
                          <AlignCenter className="h-3 w-3 text-blue-600" />
                        ) : obs.text.startsWith('Hierarchy') ? (
                          <Type className="h-3 w-3 text-blue-600" />
                        ) : (
                          <Eye className="h-3 w-3 text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-700 leading-snug">{obs.text}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{obs.time}</p>
                      </div>
                    </div>
                  </Card>
                ))}
                <div ref={observationsEndRef} />
              </div>
            )}
          </div>

          {/* Session counter */}
          <div className="p-4 border-t border-gray-200 bg-gray-50/50">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500">Observations this session:</span>
              <span className="font-semibold text-gray-900">{observations.length}</span>
            </div>
          </div>
        </aside>
      </div>

      {/* ── PUBLISH DIALOG ───────────────────────────────────────────── */}
      <Dialog open={showPublishDialog} onOpenChange={setShowPublishDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Publish & Train AI</DialogTitle>
            <DialogDescription>How should AI learn from this design?</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Add to Style DNA */}
            <label className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
              <button
                type="button"
                role="checkbox"
                aria-checked={addToStyleDNA}
                onClick={() => setAddToStyleDNA(!addToStyleDNA)}
                className={cn(
                  'mt-0.5 h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer',
                  addToStyleDNA
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'border-gray-300 bg-white',
                )}
              >
                {addToStyleDNA && <Check className="h-3 w-3" />}
              </button>
              <div>
                <p className="text-sm font-medium text-gray-900">Add to Style DNA</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Let AI learn color, font, and layout patterns from this design
                </p>
              </div>
            </label>

            {/* Mark brand approved */}
            <label className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
              <button
                type="button"
                role="checkbox"
                aria-checked={markBrandApproved}
                onClick={() => setMarkBrandApproved(!markBrandApproved)}
                className={cn(
                  'mt-0.5 h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer',
                  markBrandApproved
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'border-gray-300 bg-white',
                )}
              >
                {markBrandApproved && <Check className="h-3 w-3" />}
              </button>
              <div>
                <p className="text-sm font-medium text-gray-900">Mark as brand-approved</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Gives this design higher weight in AI training data
                </p>
              </div>
            </label>
          </div>

          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setShowPublishDialog(false)}>
              Cancel
            </Button>
            <Button variant="lime" size="sm" className="gap-1.5" onClick={handlePublish}>
              <Sparkles className="h-3.5 w-3.5" />
              Save & Train
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── TOAST ────────────────────────────────────────────────────── */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-scale-in">
          <div className="flex items-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-xl shadow-2xl">
            <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
              <Check className="h-3 w-3 text-white" />
            </div>
            <span className="text-sm font-medium">{toast}</span>
            <button
              className="ml-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
              onClick={() => setToast(null)}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
