export interface Product {

  id: number;
  nombre: string;
  stock: number;
  precio: number;

}

export const productsData: Product[] = [

  {
    id: 1,
    nombre: "Mouse",
    stock: 20,
    precio: 50
  },

  {
    id: 2,
    nombre: "Teclado",
    stock: 15,
    precio: 100
  },

  {
    id: 3,
    nombre: "Monitor",
    stock: 10,
    precio: 1200
  }

];