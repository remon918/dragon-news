import LeftSideBar from "@/component/homepage/news/LeftSideBar";
import RightSideBar from "@/component/homepage/news/RightSideBar";
import React from "react";

import { getCategories, getNewsByCategoryId } from "@/lib/data";
import NewsCard from "@/component/homepage/news/NewsCard";

const NewsCategoryPage = async ({ params }) => {
  const { id } = await params;
  console.log(id, "paramsRes");

  const categories = await getCategories();
  const news = await getNewsByCategoryId(id);

  return (
    <div className="grid grid-cols-12 w-[90%] mx-auto gap-4 my-4">
      <div className=" col-span-3 ml-4">
        <LeftSideBar categories={categories} activeId={id} />
      </div>
      <div className="font-semibold md:text-lg col-span-6">
        News by category
        <div className="space-y-3">
          {news.length > 0 ? (
            news.map((n) => {
              return (
                <NewsCard
                  key={n._id}
                    news={n}
                >
                </NewsCard>
              );
            })
          ) : (
            <h2 className="mt-9 text-center text-red-500">No news found!!</h2>
          )}
        </div>
      </div>
      <div className="col-span-3">
        <RightSideBar />
      </div>
    </div>
  );
};

export default NewsCategoryPage;
