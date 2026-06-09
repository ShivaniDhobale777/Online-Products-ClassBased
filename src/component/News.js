import React, { Component } from 'react'
import NewsItem  from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'


export default class News extends Component {

  static defaultProps = {
   category : "men's clothing",
   pageSize : 8
  }


  static propTypes ={
 category : PropTypes.string,
   pageSize : PropTypes.number
  }
 
    constructor(){
        super();
        console.log("i am from News component")
          this.state = {
                 articles : [],
                 loading : false,
                 page:1
          }
    }

   

    async componentDidMount(){
   let {setProgress} =   this.props 
      console.log("cdm");
      // let url = "https://newsapi.org/v2/top-headlines?country=us&apiKey=53f3bbb671944ebcb6340f3f8ecd9e3a"
      let url = `https://fakestoreapi.com/products/category/${this.props.category}`
        this.props.setProgress(30);
      {this.setState ({loading:true})}
      let data = await fetch(url);
       let parseData = await data.json();
       console.log(parseData);
  this.setState ({
    articles : parseData  ,
    loading:false   
  })
  this.props.setProgress(100);
    }

//   handlePreviousClick = async()=>{
// console.log("Previous")
  //   let url = `https://fakestoreapi.com/products&page=${this.state.page = 1}`
  //     let data = await fetch(url);
  //      let parseData = await data.json();
  //      console.log(parseData);
  // this.setState ({
  //   articles : parseData   ,
  //    page:this.state.page +1  
  // })
  // }

  // handleNextClick = () =>{
  // console.log("Next")
  // }

  render() {
    return (
      <div className="container my-3">
        <h2 style={{margin:"36px 0px"}}>Products - Top Products</h2>
     { this.state.loading  && <Spinner />}
       <div className='row'>
    {this.state.articles.map((element)=>{
     return <div className="col-md-4" key={element.id}>
  {/* <NewsItem  title={element.title} description={element.description} newsUrl={element.url} imageUrl={element.urlToImage}/> */}
    <NewsItem key={element.id} id={element.id} title={element.title} description={element.description}
              imageUrl={element.image}  rating={element.rating.rate} />
       </div>
   } )}
  </div> 

  <div className="d-flex justify-content-between">

{/* <button type="button" disabled={this.state.page <=1} className="btn btn-dark" onClick={this.handlePreviousClick()} > &larr;  Previous</button>
<button type="button" className="btn btn-dark" onClick={this.handleNextClick()} >Next &rarr;</button> */}
</div>

{/* <div>
   {this.state.articles.map((element2) =>{
    
   return <div className="card" style={{width: "18rem"}} >
  <img src={element2.image} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">{element2.title}</h5>
    <p className="card-text">{element2.description}</p>    
  </div>
</div>
  })}
</div> */}
         </div>
    
      
    )
  }
}
