
import React, { Component } from 'react'
import NavBar from './component/NavBar'
import News from './component/News'
import Products from './component/Products'
import ProductDetails from './component/ProductDetails'
import Home from './component/Home'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {


 constructor(){
  super();
this.state = {
    FavCount : 0,
    progress:10
  };
}

setProgress = (progress) =>{
  this.setState({progress:progress})
}


addToFavorite = () => {
    this.setState({
      FavCount: this.state.FavCount + 1
    });
    console.log(this.state.FavCount)
  }

  render() {
    return (
      <div>
      
 
      <Router>
        <NavBar FavCount={this.state.FavCount}/>
          <LoadingBar
        color="red"
        progress={this.state.progress}
        onLoaderFinished={() => this.setProgress(0)}
      />
        <Routes>
           <Route path="/" element={<Home />} />
          <Route  exact path="/Home" element={<Home/>} />
              <Route exact path="/product/:id" element={<ProductDetails   addToFavorite={this.addToFavorite} />} />
          <Route exact path="/men's clothing" element={<News key="men's clothing" setProgress={this.setProgress} category="men's clothing" pageSize={10}/>} />
          <Route exact path="/women's clothing"  element={<News key="women's clothing" setProgress={this.setProgress} category="women's clothing" />} />
          <Route exact path="/jewelery"  element={<News key="jewelery" setProgress={this.setProgress} category="jewelery" />  } />
          <Route exact path="/electronics" element={<News key="electronics"  setProgress={this.setProgress} category="electronics" />} />                     
        </Routes>
      </Router>

       
        
        {/* <Products /> */}
      </div>
    )
  }
}