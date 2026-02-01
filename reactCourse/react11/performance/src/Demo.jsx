import React, { memo } from "react";

// const Demo =memo(({nochange}) =>{
//       console.log("Demo rendered")
//   return (
//     <div>Demo {nochange}</div>
//   )
// })

// const Demo = () => {
//   console.log("Demo rendered");

//   function slowFunction(num) {
//     console.log("Slow function running...");
//     let result = 0;
//     for (let i = 0; i < 100000000; i++) {
//       result += num;
//     }
//     return result;
//   }
// //   const res=slowFunction(10)
//   const res=useMemo(()=>slowFunction(10),[])

//   return <div>Demo   number={res}</div>;
// };


const Demo =memo(({f}) =>{
    f();
      console.log("Demo rendered")
  return (
    <div>Demo </div>
  )
})

export default Demo;
