import Link from "next/link";
import React from "react";

const LeftSideBar = ({ categories, activeId }) => {
  return (
    <div>
      <h2 className="font-semibold md:text-lg ">All Categories</h2>
      <ul className="flex flex-col gap-3 md:gap-5 mt-6">
        {categories.news_category.map((category) => (
          <li
           key={category.category_id}
            className={`
                ${activeId === category.category_id && "bg-purple-500 text-white" }
             rounded-md text-center md:text-sm font-medium`}
           
          >
            <Link  href={`/category/${category.category_id}`}
            className="block p-2"
            >
                {" "}
                {category.category_name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeftSideBar;
