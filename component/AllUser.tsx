"use client";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

type AllUserProps = {
  username: string;
  email: string;
}[];

const AllUser = () => {
  const [allUser, setAllUser] = useState<AllUserProps | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const GetAllData = async () => {
      const request = await fetch("/api/alluser", {
        method: "GET",
      });
      const response = await request.json();
      if (response.success) {
        console.log(response.data);

        setAllUser(response.data as AllUserProps);
      } else {
        setError(response.message);
      }
      if (response.redirect) {
        return redirect(response.redirect);
      }
    };
    GetAllData();
  }, []);

  if (!allUser) {
    return (
      <div className="w-full h-40 flex flex-col justify-center items-center">
        <p className="text-4xl text-black animate-bounce">Loading</p>
      </div>
    );
  }
  return (
    <div className="w-full text-center p-5">
      <p className="text-xl text-black font-bold">AllUser</p>
      <div className="w-full flex flex-col gap-5 mt-10">
        {allUser.length > 0 ? (
          <>
            {allUser.map((user, index) => {
              return (
                <div
                  key={index}
                  className="w-full flex flex-row gap-5 items-center"
                >
                  <p className="text-sm text-black">{index + 1}</p>
                  <p className="text-sm text-black">{user.username}</p>
                  <p className="text-sm text-black">{user.email}</p>
                </div>
              );
            })}
          </>
        ) : (
          <>
            <div className="w-full text-center py-8">
              <p>No Register User found</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AllUser;
