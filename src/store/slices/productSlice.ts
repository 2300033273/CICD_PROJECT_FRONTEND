import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, Category } from '../../types';

interface ProductState {
  products: Product[];
  categories: Category[];
  featuredProducts: Product[];
  currentProduct: Product | null;
  filters: {
    category: string;
    minPrice: number;
    maxPrice: number;
    rating: number;
    sortBy: 'name' | 'price' | 'rating' | 'newest';
    sortOrder: 'asc' | 'desc';
  };
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
}

const initialState: ProductState = {
  products: [],
  categories: [],
  featuredProducts: [],
  currentProduct: null,
  filters: {
    category: '',
    minPrice: 0,
    maxPrice: 10000,
    rating: 0,
    sortBy: 'name',
    sortOrder: 'asc',
  },
  searchQuery: '',
  isLoading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
    },
    setFeaturedProducts: (state, action: PayloadAction<Product[]>) => {
      state.featuredProducts = action.payload;
    },
    setCurrentProduct: (state, action: PayloadAction<Product | null>) => {
      state.currentProduct = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<ProductState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
      state.currentPage = 1;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setTotalPages: (state, action: PayloadAction<number>) => {
      state.totalPages = action.payload;
    },
  },
});

export const {
  setProducts,
  setCategories,
  setFeaturedProducts,
  setCurrentProduct,
  setFilters,
  setSearchQuery,
  setLoading,
  setError,
  setCurrentPage,
  setTotalPages,
} = productSlice.actions;

export default productSlice.reducer;