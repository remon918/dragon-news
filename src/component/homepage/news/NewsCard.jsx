import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye } from "react-icons/fa";
import { IoIosStar } from "react-icons/io";

const NewsCard = ({ news }) => {
  console.log(news, "newsCard");
  return (
    <div className="card bg-base-100 w-[90%] shadow-sm ">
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
        <p className="line-clamp-3">{news.details}</p>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-7">
            <h2 className="flex items-center gap-0.5 md:gap-2">
                <IoIosStar className="text-lg text-yellow-500" />
              {news.rating.number}
            </h2>
            <h2 className="flex items-center gap-1 md:gap-2">
              <FaEye className="text-lg"/>
              {news.total_view}
            </h2>
          </div>
          <Link href={`/news/${news._id}`}>
            <button className="btn">see details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
