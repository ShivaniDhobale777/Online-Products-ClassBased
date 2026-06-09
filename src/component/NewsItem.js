import React, { Component } from 'react'
import { Link } from 'react-router-dom';

export default class NewsItem extends Component {
    constructor(){
        super();
        console.log("i am a constructor from NewsItem")
    }
  render() {
    let {title, description, imageUrl,id,rating} = this.props;
    return (
      <div className='my-' >
      
        <div className="card" style={{width:"16rem"}} >
  <img src={imageUrl} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{description}</p>
    <p className="card-text"><small className="text-muted"><strong>Rating-</strong> {rating}</small></p>
    {/* <p className="card-text">{newsUrl}</p> */}
    {/* <a href={newsUrl} className="btn btn-sm btn-primary">Read More</a> */}
    <Link to={`/product/${id}`}>
    <button>Details</button>
      </Link>
   <button type="button" className="btn btn-warning mx-3">Buy Now</button>
  </div>
</div>
      </div>
    )
  }
}
