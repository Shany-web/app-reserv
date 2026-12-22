import React, { useState } from "react";
import DescriptionSection from "../../components/organisms/descriptionSection/descriptionSection";
import HeaderLinks from "../../components/organisms/headerLinks/HeaderLinks";
import GalleryCategories from "../../components/organisms/galleryCategories/GalleryCategories";
import { Card } from "../../components/molecules/card/Card";
import { galleryData } from "../../data/galleryData";
import "./Gallery.css";
import { FooterService } from "../../components/organisms/footer/FooterService";

const Gallery = () => {
  const categories = [
    { id: 1, name: "All" },
    { id: 2, name: "French" },
    { id: 3, name: "Minimalist" },
    { id: 4, name: "Acrylic" },
    { id: 5, name: "Gel" },
    { id: 6, name: "Nail Art" },
    { id: 7, name: "Glitter & Chrome" },
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredGallery =
    activeCategory === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  return (
    <>
      <HeaderLinks />
      <DescriptionSection variant="gallery" />

      <GalleryCategories
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <section className="gallery-list container">
        {filteredGallery.map((item) => (
          <Card key={item.id} {...item} variant="gallery" />
        ))}
      </section>
      <FooterService variant="gallery-footer" />
    </>
  );
};

export default Gallery;
