import React from "react";
import "./GalleryCategories.css";

const GalleryCategories = ({
  categories = [],
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <section className="gallery-categories container">
      <div className="gallery-categories__list">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`gallery-categories__button ${
              activeCategory === category.name ? "active" : ""
            }`}
            onClick={() => onCategoryChange(category.name)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </section>
  );
};

export default GalleryCategories;
