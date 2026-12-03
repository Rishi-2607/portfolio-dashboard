'use client';

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  className?: string;
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
  className = '',
}: CategoryFilterProps) {
  return (
    <div className={`mb-8 flex flex-wrap justify-start gap-2 sm:mb-12 sm:justify-center sm:gap-3 ${className}`}>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`min-h-10 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-sm ${
            activeCategory === category
              ? 'bg-[#C1FF72] text-[#090e11] font-bold shadow-lg shadow-[#C1FF72]/20 border border-[#C1FF72]'
              : 'bg-[#111a1e] text-gray-300 border border-white/10 hover:bg-[#182428] hover:text-white'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
