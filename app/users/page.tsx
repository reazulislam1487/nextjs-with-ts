"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

//  Define Type for fetched data
interface Post1 {
  userId: number;
  id: number;
  title: string;
  body: string;
}
const Page: React.FC = () => {
  const { isPending, isError, data, error } = useQuery<Post1[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await axios.get<Post1[]>(
        "https://jsonplaceholder.typicode.com/posts"
      );
      return res.data;
    },
  });

  if (isPending) return <h1>Data is pending...</h1>;
  if (isError) return <h1>Error: {(error as Error).message}</h1>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">This is Users Page</h1>
      <p>Total Posts: {data?.length}</p>

      <ul className="mt-4 space-y-2">
        {data?.slice(0, 5).map((post) => (
          <li key={post.id} className="border p-3 rounded-lg">
            <h2 className="font-semibold">{post.title}</h2>
            <p className="text-gray-600">{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Page;
