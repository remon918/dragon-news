import React from "react";
import Marquee from "react-fast-marquee";

const news = [
  { _id:" 1", title: "বাংলাদেশে নতুন প্রযুক্তি হাব উদ্বোধন।" },
  { _id: "2", title: "ঢাকায় আন্তর্জাতিক বিজ্ঞান মেলা শুরু।" },
  { _id: "3", title: "দেশীয় সফটওয়্যার রপ্তানি রেকর্ড ছাড়িয়েছে।" },
];

const BreakingNews = () => {
  return (
    <div className="flex justify-between gap-2 items-center bg-gray-200 pr-2 mx-10 md:mx-27">
      <button className="btn bg-pink-500 text-white">Update</button>
      <Marquee pauseOnHover={true} speed={50} className="text-sm font-medium">
        {news.map((n) => {
          return <span key={n._id}>{n.title}</span>;
        })}
      </Marquee>
    </div>
  );
};

export default BreakingNews;
