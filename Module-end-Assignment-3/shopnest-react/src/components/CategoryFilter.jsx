import './CategoryFilter.css';

const CategoryFilter = ({ categories, activeCategory, onSelect }) => {
  return (
    <div className="category-filter">
      <button
        className={`cat-btn ${activeCategory === 'all' ? 'active' : ''}`}
        onClick={() => onSelect('all')}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;