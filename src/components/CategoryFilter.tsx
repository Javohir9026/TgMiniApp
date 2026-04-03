// =============================================
// CategoryFilter komponenti - kategoriya filtri
// Foydalanuvchi kategoriya tanlashiga imkon beradi
// =============================================

interface CategoryFilterProps {
  categories: string[];       // Barcha kategoriyalar ro'yxati
  selected: string;           // Tanlangan kategoriya
  onSelect: (cat: string) => void; // Tanlanganda chaqiriladigan funksiya
}

export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    // Gorizontal skroll bilan kategoriyalar qatori
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((cat) => {
        const isActive = cat === selected;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`
              flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium
              transition-all duration-200
              ${isActive
                ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-600'
              }
            `}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
