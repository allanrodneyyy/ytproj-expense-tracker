import { Fragment } from "react";
import { categories } from "../../data/categories";

export function CategorySelection({ setSelectedCategory }) {

  const handleSelectedCategory = (name) => {
    setSelectedCategory(name);
  }

  return (
    <Fragment>
      {
        categories.map((category) => (
          <div key={category.id} className="flex justify-between items-center hover:bg-gray-300 hover:rounded p-0.5 text-sm">
            <p className="px-2" onClick={e => handleSelectedCategory(category.name)}>
              {category.name}
            </p>
          </div>
        ))
      }
    </Fragment>
  )
}