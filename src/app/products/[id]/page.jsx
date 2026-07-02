"use client";

import Image from "next/image";
import Link from "next/link";
import {useParams, usePathname} from "next/navigation";
import {IoArrowBackCircleOutline} from "react-icons/io5";
import React, {useEffect, useState} from "react";
const getOneProduct = async (id) => {
  const res = await fetch(`http://localhost:4000/products/${id}`);
  return res.json();
};

const page = () => {
  const {id} = useParams();
  const [oneProduct, setOneProduct] = useState(null);

  const getOneResult = async (id) => {
    const res = await getOneProduct(id);
    setOneProduct([res]);
  };

  useEffect(() => {
    getOneResult(id);
  }, []);
  console.log(oneProduct);

  return (
    <div className="products__one-container">
      <div className="products__one-top">
        <Link href={`/products`}>
          <IoArrowBackCircleOutline className="products__icon" />
        </Link>
      </div>
      {oneProduct?.map(({id, price, description, name, category, image}) => (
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
            <p className="products__text products__price">${price}</p>
            <p className="products__text">{description}</p>
            <p className="products__text">{category}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default page;
