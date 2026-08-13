"use client";
import Image from "next/image";
import { redirect, useRouter } from "next/navigation";
import React, { useState } from "react";

type formData = {
  username: string;
  email: string;
  password: string;
};
export default function Home() {
  const router = useRouter();
  const [formData, setFormdata] = useState<formData>({
    email: "",
    password: "",
    username: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormdata((prevData) => {
      return {
        ...prevData,
        [name]: value,
      };
    });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const { email, password, username } = formData;
      if (!username || !email || !password) {
        return setError("All fied are required");
      }
      const request = await fetch(`/api/register`, {
        method: "POST",
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });
      const response = await request.json();
      if (response.success) {
        alert("Register Successfully");
        return router.push("/login");
      } else {
        setError(response.message);
      }
      console.log(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-row justify-center items-center p-5">
      <div className="md:w-1/3 w-full text-center flex flex-col gap-5 my-20">
        <p className="text-xl font-bold">WELCOME TO REGISTER PAGE</p>
        <input
          type="text"
          placeholder="Username"
          name="username"
          value={formData.username}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)}
          className="border-2 rounded-md h-12 px-4"
        />
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)}
          className="border-2 rounded-md h-12 px-4"
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)}
          className="border-2 rounded-md h-12 px-4"
        />
        {error && <p className="text-red-800 text-[0.7rem] ">{error}</p>}
        {loading ? (
          <button className="bg-blue-800/50 text-white px-5 py-2 rounded-md mt-20 cursor-not-allowed">
            Processing...
          </button>
        ) : (
          <button
            className="bg-blue-800 text-white px-5 py-2 rounded-md mt-20 cursor-pointer"
            onClick={() => handleSubmit()}
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
}
