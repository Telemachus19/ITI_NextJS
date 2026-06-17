import { useRouter } from "next/router";
import React from "react";

const Docs = () => {
  const router = useRouter();
  const { params = [] } = router.query;
  if (params.length === 2) {
    return (
      <h1>
        the first : {params[0]}, the second :{params[1]}
      </h1>
    );
  }
  if (params.length === 1) {
    return <h1>the id is :{params[0]}</h1>;
  } else {
    return (
      <div>
        <h1>Docs Page</h1>
      </div>
    );
  }
};

export default Docs;
