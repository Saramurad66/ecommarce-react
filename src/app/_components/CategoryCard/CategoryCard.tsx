import { CategoryType } from "@/api/types/routemisr.type";

export default function CategoryCard({
  category,
}: {
  category: CategoryType;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="w-[100px] h-[100px] md:w-[110px] md:h-[110px] rounded-full overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover"
        />
      </div>

      <h2 className="text-center text-sm md:text-base text-gray-600 font-medium">
        {category.name}
      </h2>
    </div>
  );
}