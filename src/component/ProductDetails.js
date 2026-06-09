import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Spinner from './Spinner';

export default function ProductDetails(props) {
    const { id } = useParams();

   

    const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(false);

  async function getProduct() {
    let url = `https://fakestoreapi.com/products/${id}`;
    setLoading(true)

    let response = await fetch(url);

    let data = await response.json();
 setLoading(false)
    setProduct(data);
    
  }

  useEffect(() => {
    getProduct();
  }, []);

    if (loading) {
    return <Spinner />;
  }

  if (!product) {
    return <h2>No Product Found</h2>;
  }

    
    return (
        <>
       
        <div className="container mt-4" style={{textAlign: "center" ,display: "flex",
        alignItems: "center",
        justifyContent: "center"}}>
          
            <div className="card" style={{ width: "25rem" }}>
                <img
                    src={product.image}
                    className="card-img-top"
                    alt={product.title}
                    style={{ height: "300px", objectFit: "contain" }}
                />

                <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>

                    <p className="card-text">
                        {product.description}
                    </p>

                    <h4>₹ {product.price}</h4>

                    <p>
                        <strong>Category:</strong> {product.category}
                    </p>

                    <p>
                        <strong>Rating:</strong> {product.rating?.rate}
                    </p>
                    <button className="btn btn-danger" onClick={props.addToFavorite}> ❤️ Add to Favorite </button>
                    <button type="button" className="btn btn-warning mx-3">Buy Now</button>
                </div>
            </div>
        </div>
        </>
    );
}