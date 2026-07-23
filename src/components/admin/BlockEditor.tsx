import { useState, useRef, useEffect } from "react";
import { Heading1, Heading2, Heading3, List, ListOrdered, Quote, FileText, Image, Plus, GripVertical, MoreHorizontal } from "lucide-react";
export type BlockType = "paragraph" | "heading1" | "heading2" | "heading3" | "bulletedList" | "numberedList" | "quote" | "code";
export interface Block {
 id: string;
 type: BlockType;
 content: string;
}
interface BlockEditorProps {
 blocks: Block[];
 onChange: (blocks: Block[]) => void;
 placeholder?: string;
}
const blockIcons: Record<BlockType, typeof Heading1> = {
 paragraph: FileText,
 heading1: Heading1,
 heading2: Heading2,
 heading3: Heading3,
 bulletedList: List,
 numberedList: ListOrdered,
 quote: Quote,
 code: FileText,
};
const blockTypeLabels: Record<BlockType, string> = {
 paragraph: "文本",
 heading1: "标题 1",
 heading2: "标题 2",
 heading3: "标题 3",
 bulletedList: "无序列表",
 numberedList: "有序列表",
 quote: "引用",
 code: "代码",
};
export default function BlockEditor({ blocks, onChange, placeholder = "输入内容或输入 / 选择块类型..." }: BlockEditorProps) {
 const [showMenu, setShowMenu] = useState(false);
 const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
 const [focusedBlockId, setFocusedBlockId] = useState<string | null>(null);
 const [hoveredBlockId, setHoveredBlockId] = useState<string | null>(null);
 const [showBlockMenu, setShowBlockMenu] = useState<string | null>(null);
 const containerRef = useRef<HTMLDivElement>(null);
 const addBlock = (type: BlockType, index: number) => {
 const newBlock: Block = {
 id: Date.now().toString(),
 type,
 content: "",
 };
 const newBlocks = [...blocks];
 newBlocks.splice(index + 1, 0, newBlock);
 onChange(newBlocks);
 setShowMenu(false);
 };
 const updateBlock = (id: string, updates: Partial<Block>) => {
 onChange(blocks.map((block) => block.id === id ? { ...block, ...updates } : block));
 };
 const deleteBlock = (id: string) => {
 if (blocks.length === 1) {
 onChange([{ id, type: "paragraph", content: "" }]);
 }
 else {
 onChange(blocks.filter((block) => block.id !== id));
 }
 };
 const moveBlock = (fromIndex: number, toIndex: number) => {
 const newBlocks = [...blocks];
 const [removed] = newBlocks.splice(fromIndex, 1);
 newBlocks.splice(toIndex, 0, removed);
 onChange(newBlocks);
 };
 const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
 if (e.key === "Enter" && !e.shiftKey) {
 e.preventDefault();
 const newBlock: Block = {
 id: Date.now().toString(),
 type: blocks[index].type === "paragraph" ? "paragraph" : "paragraph",
 content: "",
 };
 const newBlocks = [...blocks];
 newBlocks.splice(index + 1, 0, newBlock);
 onChange(newBlocks);
 }
 if (e.key === "Backspace" && blocks[index].content === "" && index > 0) {
 e.preventDefault();
 deleteBlock(blocks[index].id);
 }
 };
 const handleSlashCommand = (index: number) => {
 if (blocks[index].content === "") {
 setMenuPosition({ x: 0, y: 0 });
 setShowMenu(true);
 }
 };
 useEffect(() => {
 const handleClickOutside = (e: MouseEvent) => {
 if (!containerRef.current?.contains(e.target as Node)) {
 setShowMenu(false);
 setShowBlockMenu(null);
 }
 };
 document.addEventListener("mousedown", handleClickOutside);
 return () => document.removeEventListener("mousedown", handleClickOutside);
 }, []);
 const renderBlockContent = (block: Block, index: number) => {
 const Icon = blockIcons[block.type];
 switch (block.type) {
 case "heading1":
 return (<div className="flex items-center gap-3">
 <Icon className="w-5 h-5 text-text-muted flex-shrink-0"/>
 <input type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onFocus={() => setFocusedBlockId(block.id)} onBlur={() => setFocusedBlockId(null)} onKeyDown={(e) => handleKeyDown(e, index)} className="flex-1 text-3xl font-bold bg-transparent border-none outline-none text-text-primary placeholder-text-muted w-full" placeholder="标题"/>
 </div>);
 case "heading2":
 return (<div className="flex items-center gap-3">
 <Icon className="w-4 h-4 text-text-muted flex-shrink-0"/>
 <input type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onFocus={() => setFocusedBlockId(block.id)} onBlur={() => setFocusedBlockId(null)} onKeyDown={(e) => handleKeyDown(e, index)} className="flex-1 text-2xl font-bold bg-transparent border-none outline-none text-text-primary placeholder-text-muted w-full" placeholder="标题"/>
 </div>);
 case "heading3":
 return (<div className="flex items-center gap-3">
 <Icon className="w-4 h-4 text-text-muted flex-shrink-0"/>
 <input type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onFocus={() => setFocusedBlockId(block.id)} onBlur={() => setFocusedBlockId(null)} onKeyDown={(e) => handleKeyDown(e, index)} className="flex-1 text-xl font-semibold bg-transparent border-none outline-none text-text-primary placeholder-text-muted w-full" placeholder="标题"/>
 </div>);
 case "quote":
 return (<div className="flex gap-3">
 <div className="w-1.5 h-full bg-primary rounded-full flex-shrink-0 mt-2"/>
 <input type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onFocus={() => setFocusedBlockId(block.id)} onBlur={() => setFocusedBlockId(null)} onKeyDown={(e) => handleKeyDown(e, index)} className="flex-1 text-text-secondary italic bg-transparent border-none outline-none placeholder-text-muted w-full" placeholder="引用文本"/>
 </div>);
 case "code":
 return (<div className="bg-surface-dark rounded-lg p-4">
 <textarea value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onFocus={() => setFocusedBlockId(block.id)} onBlur={() => setFocusedBlockId(null)} onKeyDown={(e) => handleKeyDown(e, index)} className="w-full bg-transparent border-none outline-none text-text-primary font-mono text-sm placeholder-text-muted resize-none h-auto" rows={3} placeholder="输入代码..."/>
 </div>);
 case "bulletedList":
 case "numberedList":
 return (<div className="flex items-start gap-2">
 <span className="text-text-muted mt-1.5">{block.type === "numberedList" ? `${index + 1}.` : "•"}</span>
 <input type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onFocus={() => setFocusedBlockId(block.id)} onBlur={() => setFocusedBlockId(null)} onKeyDown={(e) => handleKeyDown(e, index)} className="flex-1 bg-transparent border-none outline-none text-text-primary placeholder-text-muted w-full" placeholder="列表项"/>
 </div>);
 default:
 return (<input type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onFocus={() => setFocusedBlockId(block.id)} onBlur={() => setFocusedBlockId(null)} onKeyDown={(e) => handleKeyDown(e, index)} className="w-full bg-transparent border-none outline-none text-text-primary placeholder-text-muted" placeholder={placeholder}/>);
 }
 };
 return (<div ref={containerRef} className="relative">
 <div className="space-y-1">
 {blocks.map((block, index) => (<div key={block.id} className={`group flex items-start gap-2 px-2 py-1 rounded-lg transition-colors ${focusedBlockId === block.id ? "bg-surface-light" : ""}`} onMouseEnter={() => setHoveredBlockId(block.id)} onMouseLeave={() => {
 setHoveredBlockId(null);
 setShowBlockMenu(null);
 }}>
 <div className="flex flex-col items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity -ml-2">
 <button className="p-1 hover:bg-surface-light rounded cursor-grab active:cursor-grabbing" onClick={() => {
 if (index > 0)
 moveBlock(index, index - 1);
 }} disabled={index === 0}>
 <GripVertical className="w-3 h-3 text-text-muted"/>
 </button>
 <button className="p-1 hover:bg-surface-light rounded" onClick={() => {
 if (index < blocks.length - 1)
 moveBlock(index, index + 1);
 }} disabled={index === blocks.length - 1}>
 <GripVertical className="w-3 h-3 text-text-muted"/>
 </button>
 </div>

 <div className="flex-1 min-w-0">
 {renderBlockContent(block, index)}
 </div>

 <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-surface-light rounded" onClick={() => setShowBlockMenu(showBlockMenu === block.id ? null : block.id)}>
 <MoreHorizontal className="w-4 h-4 text-text-muted"/>
 </button>

 {showBlockMenu === block.id && (<div className="absolute right-0 mt-2 bg-surface border border-border rounded-lg shadow-xl py-2 z-10 min-w-[160px]">
 <button className="w-full px-4 py-2 text-left text-sm text-text-secondary hover:bg-surface-light hover:text-text-primary" onClick={() => {
 deleteBlock(block.id);
 setShowBlockMenu(null);
 }}>
 删除块
 </button>
 <div className="border-t border-border my-2"/>
 <div className="px-2">
 {Object.entries(blockIcons).map(([type, Icon]) => (<button key={type} className="w-full flex items-center gap-3 px-2 py-2 text-left text-sm text-text-secondary hover:bg-surface-light hover:text-text-primary rounded" onClick={() => {
 updateBlock(block.id, { type: type as BlockType });
 setShowBlockMenu(null);
 }}>
 <Icon className="w-4 h-4"/>
 {blockTypeLabels[type as BlockType]}
 </button>))}
 </div>
 </div>)}
 </div>))}
 </div>

 {blocks.length === 0 && (<div className="py-8 text-center text-text-muted">
 <p>{placeholder}</p>
 </div>)}

 {showMenu && (<div className="absolute bg-surface border border-border rounded-xl shadow-xl py-2 z-50 min-w-[240px]" style={{ left: menuPosition.x, top: menuPosition.y }}>
 {Object.entries(blockIcons).map(([type, Icon]) => (<button key={type} className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-surface-light transition-colors" onClick={() => {
 const emptyIndex = blocks.findIndex((b) => b.content === "");
 addBlock(type as BlockType, emptyIndex >= 0 ? emptyIndex : blocks.length - 1);
 }}>
 <Icon className="w-4 h-4 text-text-muted"/>
 <span className="text-text-primary">{blockTypeLabels[type as BlockType]}</span>
 </button>))}
 </div>)}

 <button className="w-full flex items-center gap-2 px-4 py-2 text-text-muted hover:text-text-primary hover:bg-surface-light rounded-lg transition-colors mt-4" onClick={() => {
 setMenuPosition({ x: 0, y: 0 });
 setShowMenu(true);
 }}>
 <Plus className="w-4 h-4"/>
 <span className="text-sm">添加块</span>
 </button>
 </div>);
}
