import React, { useEffect, useState } from "react";
import axios from 'axios';

const Cards=()=>{
const [studid, setid]=useState(null);
const [card, setCard] = useState([]);



useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/posts')
        .then(res => {
            setCard(res.data)
        })
        .catch(error => {
            console.log(error);
        })
    }, [])

// const showId=(id)=>{

//setid(id)

//}

return(

<>

<hr />

<br /> <br />

{/* <div className="container-fluid mx-5">…

</div> */}

<div className="container-fluid mx-5">
        <div className="row">
            {card.map((cards)=>(
                <div className="col-md-3">
                    <div className="card">
                        <div className="card-header"><h4>{cards.title}</h4></div>
                        <div className="card-header"><h4>{cards.body}</h4></div>
                    </div>
                </div>
                ))
            }
    </div>

</div>

</>
)
}
export default Cards;
