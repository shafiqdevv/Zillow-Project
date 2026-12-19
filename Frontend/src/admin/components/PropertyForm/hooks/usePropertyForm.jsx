import { useState, useEffect } from "react";
import { getTags } from "../../../../services/tagService";

function usePropertyForm(initialData = {}, onSubmit) {
  // Form Data
  const [formData, setFormData] = useState({
    price: initialData.price ?? "",
    discount: initialData.discount ?? 0,
    address: initialData.address ?? "",
    zip_code: initialData.zip_code ?? "",
    bedrooms: initialData.bedrooms ?? 0,
    bathrooms: initialData.bathrooms ?? 0,
    area: initialData.area ?? "",
    garage_spaces: initialData.garage_spaces ?? 0,
    has_swimming_pool: initialData.has_swimming_pool ?? false,
    property_type: initialData.property_type ?? "house",
    status: initialData.status ?? "for_sale",
    latitude: initialData.latitude ?? null,
    longitude: initialData.longitude ?? null,
  });

  // Images
  const [images, setImages] = useState(
    initialData.images?.length
      ? initialData.images.map((item) => item.image)
      : [""]
  );

  // Tags
  const [availableTags, setAvailableTags] = useState([]);

  const [selectedTags, setSelectedTags] = useState(
    initialData.tag_details?.map((tag) => tag.id) ??
      initialData.tags?.map((tag) =>
        typeof tag === "object" ? tag.id : tag
      ) ??
      []
  );

  const [tagsLoading, setTagsLoading] = useState(true);
  const [tagsError, setTagsError] = useState("");

  // Fetch Tags
  useEffect(() => {
    async function fetchTags() {
      try {
        setTagsLoading(true);
        setTagsError("");

        const data = await getTags();

        setAvailableTags(
          Array.isArray(data) ? data : (data.results ?? [])
        );
      } catch (error) {
        console.error("Error fetching tags:", error);
        setTagsError("Failed to load tags.");
      } finally {
        setTagsLoading(false);
      }
    }

    fetchTags();
  }, []);

  // Form Changes
  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  // Tag Selection
  function handleTagChange(tagId) {
    setSelectedTags((previousTags) =>
      previousTags.includes(tagId)
        ? previousTags.filter((id) => id !== tagId)
        : [...previousTags, tagId]
    );
  }

  // Image Changes
  function handleImageChange(index, value) {
    setImages((previousImages) =>
      previousImages.map((image, i) =>
        i === index ? value : image
      )
    );
  }

  function addImageField() {
    setImages((previousImages) => [...previousImages, ""]);
  }

  function removeImageField(index) {
    setImages((previousImages) =>
      previousImages.filter((_, i) => i !== index)
    );
  }

  // Submit Form
  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      ...formData,
      price: Number(formData.price),
      discount: Number(formData.discount),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      area: Number(formData.area),
      garage_spaces: Number(formData.garage_spaces),

      latitude:
        formData.latitude === null
          ? null
          : Number(formData.latitude),

      longitude:
        formData.longitude === null
          ? null
          : Number(formData.longitude),

      tags: selectedTags,

      images: images
        .filter((image) => image.trim() !== "")
        .map((image) => ({
          image: image.trim(),
        })),
    });
  }

  return {
    formData,
    setFormData,
    images,
    availableTags,
    selectedTags,
    tagsLoading,
    tagsError,
    handleChange,
    handleTagChange,
    handleImageChange,
    addImageField,
    removeImageField,
    handleSubmit,
  };
}

export default usePropertyForm;