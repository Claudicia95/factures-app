import { SignIn } from "@clerk/nextjs";
import React from "react";

const Page = () => {
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">
            <SignIn />
         </h1>
          <p className="py-6">Welcome to our app! Please sign up to get started.</p>
        </div>
      </div>
    </div>
  );
};

export default Page;