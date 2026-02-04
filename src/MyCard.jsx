import React from 'react'

const MyCard = (props) => {
  return (
    <>
      <div style={{
      border: "1px",
      width: "220px",
      padding: "10px",
      margin: "10px",
      display: "inline-block",
      textAlign: "center"
    }}>

      <img
        src={props.img}
        width="100"
        height="100"
        style={{ borderRadius: "50%" }}
      />

      <h3>{props.name}</h3>
      <p>{props.company}</p>
      <p>{props.role}</p>
      <small>{props.email}</small>

    </div>
    </>
  )
}

export default MyCard

// function MyCard(props) {
//   return (
//     <div style={{
//       border: "1px solid gray",
//       width: "220px",
//       padding: "10px",
//       margin: "10px",
//       display: "inline-block",
//       textAlign: "center"
//     }}>

//       <img
//         src={props.img}
//         width="100"
//         height="100"
//         style={{ borderRadius: "50%" }}
//       />

//       <h3>{props.name}</h3>
//       <p>{props.company}</p>
//       <p>{props.role}</p>
//       <small>{props.email}</small>

//     </div>
//   );
// }

// export default MyCard;
