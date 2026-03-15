import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../index";
import nuitManImg from "../../assets/nuit-man.avif";
import tarjeteroImg from "../../assets/tarjetero-cuero.webp";
import camisaNegraImg from "../../assets/camisa-oxford-negra.webp";
import corbataSedaImg from "../../assets/corbata-seda.webp";

export type Product = {
  id: number;
  name: string;
  category: string;
  tab: string;
  price: number;
  imageUrl: string;
};

type ProductsState = {
  items: Product[];
};

const initialState: ProductsState = {
  items: [
    {
      id: 1,
      name: "Nuit Intense",
      category: "Fragancia 100ml",
      tab: "Fragancias",
      price: 120,
      imageUrl: nuitManImg,
    },
    {
      id: 2,
      name: "Tarjetero de Cuero",
      category: "Marroquineria Fina",
      tab: "Marroquineria",
      price: 85,
      imageUrl: tarjeteroImg,
    },
    {
      id: 3,
      name: "Camisa Oxford",
      category: "Sastreria Blanca",
      tab: "Sastreria",
      price: 150,
      imageUrl: camisaNegraImg,
    },
    {
      id: 4,
      name: "Corbata de Seda",
      category: "Accesorios",
      tab: "Coleccion",
      price: 95,
      imageUrl: corbataSedaImg,
    },
  ],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export const selectAllProducts = (state: RootState) => state.products.items;

export default productsSlice.reducer;
