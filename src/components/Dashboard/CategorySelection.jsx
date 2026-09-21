import { Fragment } from "react";
import { categories } from "../../data/categories";

export function CategorySelection({ setSelectedCategory }) {
  return (
    <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50 ">
      {
        categories.map((category) => (
          <div key={category.id} className="flex justify-between items-center hover:bg-gray-300 hover:rounded p-0.5 text-sm">
            <p className="px-2" onClick={() => setSelectedCategory(category.name)}>
              {category.name}
            </p>
          </div>
        ))
      }
    </div>
  )
}