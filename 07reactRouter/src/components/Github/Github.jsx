import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
const Github = () => {
  const data = useLoaderData();

  //this the first way of calling  fetch data
  // const [data, setData] = useState([]);
  // useEffect(() => {
  //   fetch("https://api.github.com/users/hiteshchoudhary")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //       setData(data);
  //     });
  // }, []);

  return (
    <>
      <h1 className="text-center text-3xl m-4 bg-gray-600 text-white p-4">
        GIthub Followers:{data.followers}
      </h1>
      <img src={data.avatar_url} width={300} alt="git pitcher" />
      <span className="text-3xl text-success">{data.bio}</span>
    </>
  );
};

export default Github;

//  one other way to call api data is by lodear. useing this its load the data on on mouse event
// and when u caome on page the latency is not show to user exprince

export const getGithubLoader = async () => {
  const response = await fetch("https://api.github.com/users/hiteshchoudhary");
  return response.json();
};
