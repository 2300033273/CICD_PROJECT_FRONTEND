import { useSelector, useDispatch } from 'react-redux';
import { useCallback, useEffect } from 'react';
import { RootState } from '../store';
import {
  setProducts,
  setCategories,
  setFeaturedProducts,
  setCurrentProduct,
  setLoading,
  setError,
  setTotalPages,
} from '../store/slices/productSlice';
import { productsAPI, categoriesAPI } from '../services/api';

export const useProducts = () => {
  const dispatch = useDispatch();
  const productsState = useSelector((state: RootState) => state.products);

  const fetchProducts = useCallback(async (params?: any) => {
    try {
      dispatch(setLoading(true));
      const data = await productsAPI.getProducts(params);
      dispatch(setProducts(data.products));
      dispatch(setTotalPages(data.totalPages));
      dispatch(setError(null));
    } catch (error: any) {
      dispatch(setError(error.response?.data?.message || 'Failed to fetch products'));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  const fetchProduct = useCallback(async (id: string) => {
    try {
      dispatch(setLoading(true));
      const product = await productsAPI.getProduct(id);
      dispatch(setCurrentProduct(product));
      dispatch(setError(null));
      return product;
    } catch (error: any) {
      dispatch(setError(error.response?.data?.message || 'Failed to fetch product'));
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  const fetchFeaturedProducts = useCallback(async () => {
    try {
      const products = await productsAPI.getFeaturedProducts();
      dispatch(setFeaturedProducts(products));
    } catch (error: any) {
      console.error('Failed to fetch featured products:', error);
    }
  }, [dispatch]);

  const fetchCategories = useCallback(async () => {
    try {
      const categories = await categoriesAPI.getCategories();
      dispatch(setCategories(categories));
    } catch (error: any) {
      console.error('Failed to fetch categories:', error);
    }
  }, [dispatch]);

  return {
    ...productsState,
    fetchProducts,
    fetchProduct,
    fetchFeaturedProducts,
    fetchCategories,
  };
};