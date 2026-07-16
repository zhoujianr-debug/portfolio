import { useState } from "react";
import { ChevronDown, ChevronUp, Trash2, Plus, GripVertical } from "lucide-react";
import Button from "./Button";

interface ListEditorProps<T> {
  title: string;
  items: T[];
  onChange: (items: T[]) => void;
  renderForm: (item: T, index: number, onUpdate: (item: T) => void) => React.ReactNode;
  createEmptyItem: () => T;
  getItemTitle: (item: T) => string;
}

export default function ListEditor<T>({
  title,
  items,
  onChange,
  renderForm,
  createEmptyItem,
  getItemTitle,
}: ListEditorProps<T>) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleAdd = () => {
    const newItems = [...items, createEmptyItem()];
    onChange(newItems);
    setExpandedIndex(newItems.length - 1);
  };

  const handleDelete = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
    if (expandedIndex === index) setExpandedIndex(null);
  };

  const handleUpdate = (index: number, updatedItem: T) => {
    const newItems = items.map((item, i) => (i === index ? updatedItem : item));
    onChange(newItems);
  };

  const handleMove = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === items.length - 1) return;
    const newIndex = direction === "up" ? index - 1 : index + 1;
    const newItems = [...items];
    [newItems[index], newItems[newIndex]] = [newItems[newIndex], newItems[index]];
    onChange(newItems);
    setExpandedIndex(newIndex);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        <Button variant="primary" onClick={handleAdd}>
          <Plus className="w-4 h-4" />
          添加
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="card">
            <div
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors"
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
            >
              <div className="flex items-center gap-3">
                <GripVertical className="w-4 h-4 text-text-muted" />
                <span className="font-medium text-text-primary">
                  {getItemTitle(item)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="p-1.5 rounded-lg hover:bg-white/10 text-text-muted hover:text-text-primary transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMove(index, "up");
                  }}
                  disabled={index === 0}
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  className="p-1.5 rounded-lg hover:bg-white/10 text-text-muted hover:text-text-primary transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMove(index, "down");
                  }}
                  disabled={index === items.length - 1}
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-red-400 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(index);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {expandedIndex === index ? (
                  <ChevronUp className="w-4 h-4 text-text-muted" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-text-muted" />
                )}
              </div>
            </div>

            {expandedIndex === index && (
              <div className="px-4 pb-4 border-t border-border">
                <div className="pt-4">
                  {renderForm(item, index, (updatedItem) => handleUpdate(index, updatedItem))}
                </div>
              </div>
            )}
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-12 card">
            <p className="text-text-muted mb-4">暂无内容，点击下方按钮添加</p>
            <Button variant="primary" onClick={handleAdd}>
              <Plus className="w-4 h-4" />
              添加
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
