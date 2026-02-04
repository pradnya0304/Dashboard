import React from "react";

const DemoProps = ({ info }) => {
  return (
    <>
      <h1>Props Example</h1>
      <p>Brand name: {info.brandname}</p>
      {/* <p>Color: {info.color}</p> */}
    </>
  );
};

export default DemoProps;
