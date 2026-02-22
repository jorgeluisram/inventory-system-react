import { Modal, Input, InputNumber, Form } from "antd";
import type { Product } from "../data/products";

interface Props {

  open: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;

}

const ProductForm = ({open, onClose, onSave}:Props)=>{

 const [form] = Form.useForm();

 const saveProduct = ()=>{

   form.validateFields().then(values=>{

     const newProduct:Product={

       id: Date.now(),
       nombre: values.nombre,
       stock: values.stock,
       precio: values.precio

     };

     onSave(newProduct);

     form.resetFields();
     onClose();

   });

 }

 return(

 <Modal
 title="Nuevo Producto"
 open={open}
 onCancel={onClose}
 onOk={saveProduct}
 >

 <Form form={form} layout="vertical">

 <Form.Item
 label="Nombre"
 name="nombre"
 rules={[{required:true}]}
 >
 <Input/>
 </Form.Item>

 <Form.Item
 label="Stock"
 name="stock"
 rules={[{required:true}]}
 >
 <InputNumber style={{width:"100%"}}/>
 </Form.Item>

 <Form.Item
 label="Precio"
 name="precio"
 rules={[{required:true}]}
 >
 <InputNumber style={{width:"100%"}}/>
 </Form.Item>

 </Form>

 </Modal>

 );

}

export default ProductForm;