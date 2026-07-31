import { ICategory } from "./ICategory";

interface ICategoryHeaderProps {
  category: ICategory;
}

function CategoryHeader({ category }: ICategoryHeaderProps) {
  return (
    <section className="d-flex flex-column gap-3">
      <dl>
        <dt>Name</dt>
        <dd>{category.name}</dd>
      </dl>
      <dl>
        <dt>Sort Order</dt>
        <dd>{category.sortOrder}</dd>
      </dl>
    </section>
  );
}

export default CategoryHeader;
