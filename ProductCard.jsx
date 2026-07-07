//  ssr : csr ,  server : client
"use client";
import Image from "next/image";
// react > 

import Link from "next/link";
import { useState } from "react";

export default function ProductCard({product}) {
    
  return (
    <div>
      <Image width={250} height={250} src={product.thumbnail}  alt="...."/>
      <h1>{product.title}</h1>
      <p>{product.price}</p>
      <Link href={`products/${product.id}`}>Show More</Link>
    <button onClick={()=>{ alert("Product Added") }}>Add to cart</button>
      
    </div>
  );
}
