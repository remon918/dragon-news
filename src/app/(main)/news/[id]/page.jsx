import { getNewsDetailsById } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BiArrowToRight } from "react-icons/bi";
import { BsArrowRight } from "react-icons/bs";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye } from "react-icons/fa";
import { IoIosStar } from "react-icons/io";

export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  console.log(id, "params");
  const news = await getNewsDetailsById(id);
  console.log(news, "news")
  return {
    title : news.title,
    description : news.details,
  }
};

const NewsDetailsPage = async ({ params }) => {
  const { id } = await params;
  // console.log("paramsRes", id)
  const news = await getNewsDetailsById(id);
  // console.log(news, "news")
  return (
    <div className="md:w-[60%] w-[85%] mx-auto my-5 card">
      <div className="card-body">
        <div className="flex justify-between items-center bg-slate-200 p-1 md:p-3 rounded-md">
          <div className="flex items-center gap-2 ">
            <Image
              className="rounded-full"
              src={news.author?.img}
              alt={news.title}
              height={40}
              width={40}
            ></Image>
            <div className="">
              <h2>{news.author?.name}</h2>
              <p className="text-xs font-normal">
                {news.author?.published_date}
              </p>
            </div>
          </div>
          <div className=" flex items-center gap-2">
            <CiShare2 className="text-xl" />
            <CiBookmark className="text-xl" />
          </div>
        </div>

        <h2 className="card-title">{news.title}</h2>

        <figure>
          <Image
            src={news.image_url}
            alt={news.title}
            width={300}
            height={300}
            className="w-full"
          ></Image>
        </figure>
        <p className="">{news.details}</p>

        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2 md:gap-7">
            <h2 className="flex items-center gap-0.5 md:gap-2">
              <IoIosStar className="text-lg text-yellow-500" />
              {news.rating.number}
            </h2>
            <h2 className="flex items-center gap-1 md:gap-2">
              <FaEye className="text-lg" />
              {news.total_view}
            </h2>
          </div>
          <Link href={`/category/${news.category_id}`}>
            <button className="btn bg-pink-500 text-white flex justify-start">
              See other news for this category <BsArrowRight />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailsPage;
