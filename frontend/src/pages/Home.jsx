import React from "react";
import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";

const Home = () => {
  return (
    <div className="h-screen w-full">
      <div className="h-130 w-full bg-center bg-cover  flex  bg-[url(/uberHomeImage.jpg)] ">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
          alt="uberLogo"
          className="text-4xl m-5 h-7 w-20 "
        />
      </div>
      <div className="bg-white h-1/5 mt-auto  w-full  flex flex-col justify-center">
        <h1 className=" ml-4 mt-2 text-3xl font-bold">Get started with Uber</h1>
        <Link to="/user/login">
          <div className=" bg-black ml-4 mt-3 flex  items-center justify-center gap-4  mr-4  text-white text-xl py-3 px-4 rounded  transition-all duration-300 active:scale-">
            Continue
            <span className="text-white text-4xl ">
              <MoveRight />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Home;
