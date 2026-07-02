"use client";
import Image from "next/image";
import Link from "next/link";
import {useRouter} from "next/navigation";
import React, {useEffect, useState} from "react";

const getProducts = async () => {
  const res = await fetch("http://localhost:4000/products");
  return res.json();
};

const ProductsPage = () => {
  const [products, setProducts] = useState(null);
  const getRes = async () => {
    const res = await getProducts();
    setProducts(res);
  };
  useEffect(() => {
    getRes();
  }, []);
  const route = useRouter();
  const handleItem = (id) => {
    route.push(`products/${id}`);
  };

  return (
    <div className="products">
      {/* <div className="products__one-top">
        <Link href={`/products`}>
        
        </Link>
      </div> */}
      {products?.map(({id, name, price, description, category, image}) => (
        <div
          onClick={() => handleItem(id)}
          key={`${id} ${name}`}
          className="products__items"
        >
          <Image
            className="products__image"
            width={100}
            height={100}
            src={image}
            alt={name}
          />
          <div className="products__items-bottom">
            <div className="products__items-bottom-top">
              <p className="products__text products__price">${price}</p>{" "}
              <p className="products__text products__category">{category}</p>
            </div>
            <p className="products__text">{description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductsPage;
