import type { Category } from "../../types/Category";

interface CategoryCardProps {
    category: Category;
}

const CategoryCard = ({
    category
}: CategoryCardProps) => {

    return (
        <div className="category-card">

            <h3>{category.name}</h3>

            <p>
                Parent: {category.parentCategory}
            </p>

            <p>
                {category.active
                    ? "Active"
                    : "Inactive"}
            </p>

        </div>
    );
};

export default CategoryCard;