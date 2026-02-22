import { Table } from "antd";
import type { Product } from "../data/products";

interface Props{

 products:Product[];

}

const ProductTable = ({products}:Props)=>{

 const columns = [

 {
   title:"ID",
   dataIndex:"id"
 },

 {
   title:"Producto",
   dataIndex:"nombre"
 },

 {
   title:"Stock",
   dataIndex:"stock"
 },

 {
   title:"Precio",
   dataIndex:"precio"
 }

 ];

 return(

 <Table
 columns={columns}
 dataSource={products}
 rowKey="id"
 />

 );

}

export default ProductTable;