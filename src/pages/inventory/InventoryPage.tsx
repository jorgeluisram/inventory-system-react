import { useState } from "react";
import { Button } from "antd";
import ProductTable from "../../components/ProductTable";
import { productsData } from "../../data/products";
import type { Product } from "../../data/products";
const InventoryPage = () => {

  const [products, setProducts] = useState<Product[]>(productsData);

  return (

    <div style={{padding:"20px"}}>

      <h2>Inventario</h2>

      <Button
        type="primary"
        style={{marginBottom:"15px"}}
      >
        Nuevo Producto
      </Button>

      <ProductTable
        products={products}
      />

    </div>

  );

};

export default InventoryPage;