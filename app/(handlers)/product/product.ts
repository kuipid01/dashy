/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Product, ProductCreationShortDTO } from "../types/product";
import { api } from "../base";
import { ProductWithSales } from "@/app/(protected)/_components/top-selling-products-v2";

const fetchProducts = async (): Promise<Product[]> => {
  const response = await api.get(`/products`);
  return response.data;
};
const fetchCategories = async (): Promise<string[]> => {
  const response = await api.get(`/products/categories`);
  return response.data?.categories ?? response.data;
};
const fetchTopProducts = async (): Promise<ProductWithSales[]> => {
  const response = await api.get(`/top/products `);
  console.log("Top Products Res ponse:", response.data);
  return response.data.products;
};
const fetchProduct = async (id: string | number): Promise<Product> => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};
const addProduct = async (product: Product): Promise<Product> => {
  const response = await api.post(`/products`, product);
  return response.data;
};
const addProductShort = async (product: ProductCreationShortDTO): Promise<Product> => {
  const response = await api.post(`/products`, product);
  return response.data;
};
const updateProduct = async (
  id: string | number,
  product: Partial<Product>
): Promise<Product> => {
  const response = await api.put(`/products/${id}`, product);
  return response.data;
};
const updateProductImages = async (
  id: string | number,
  product: Partial<Product>
): Promise<Product> => {
  const response = await api.put(`/products-image/${id}`, product);
  return response.data;
};
const uploadImage = async (images: File[]): Promise<any> => {
  const formData = new FormData();
  images.forEach((file) => formData.append("files", file));

  console.log([...formData.entries()]); // ✅ Confirm what you're sending

  const response = await api.post(`/upload`, formData, {
    headers: {
      "Content-Type": "multipart/form-data", //
    },
  });
  console.log(response, "response")
  return response.data;
};
export const uploadImageUnprotected = async (images: File[]): Promise<any> => {
  const formData = new FormData();
  images.forEach((file) => formData.append("files", file));

  console.log([...formData.entries()]); // ✅ Confirm what you're sending

  const response = await api.post(`/upload-unprotected`, formData, {
    headers: {
      "Content-Type": "multipart/form-data", //
    },
  });
  console.log(response, "response")
  return response.data;
};

export const useFetchUserProducts = () => {
  const { data, isLoading, error, isError } = useQuery<Product[], Error>({
    queryKey: ["products"],
    queryFn: fetchProducts,
    retry: 1,
  });

  return {
    data,
    isLoading,
    error,
    isError,
  };
};
export const useFetchTopProducts = () => {
  const { data, isLoading, error, isError } = useQuery<ProductWithSales[], Error>({
    queryKey: ["top-products"],
    queryFn: fetchTopProducts,
    retry: 1,
  });

  return {
    data,
    isLoading,
    error,
    isError,
  };
};
export const useFetchCategories = () => {
  const { data, isLoading, error, isError } = useQuery<string[], Error>({
    queryKey: ["product-categories"],
    queryFn: fetchCategories,
    retry: 1,
  });

  return {
    categories: data ?? [],
    isLoading,
    error,
    isError,
  };
};
export const useGetCurrentProduct = (id: string | number) => {
  const { data, isLoading, error, isError } = useQuery<Product, Error>({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
    retry: 1,
  });

  return {
    product: data,
    isLoading,
    error,
    isError,
  };
};

export const usePublishProducts = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (product: Product) => addProduct(product),
  });

  return {
    mutateAsync,
    isPending,
  };
};
export const usePublishProductsShort = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (product: ProductCreationShortDTO) => addProductShort(product),
  });

  return {
    mutateAsync,
    isPending,
  };
};
export const useUpdateProduct = (id: string | number) => {
  const query = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (product: Partial<Product>) => updateProduct(id, product),
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["product", id] });
      query.invalidateQueries({ queryKey: ["products"] });
    },
  });

  return {
    mutateAsync,
    isPending,
  };
};
export const useUpdateProductImages = (id: string | number) => {
  const query = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (product: Partial<Product>) => updateProductImages(id, product),
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["product", id] });
      query.invalidateQueries({ queryKey: ["products"] });
    },
  });

  return {
    mutateAsync,
    isPending,
  };
};

export const useUploadImage = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (image: File[]) => uploadImage(image),
  });

  return {
    upload: mutateAsync,
    isPending,
  };
};
export const useUploadImageUnprotected = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (image: File[]) => uploadImageUnprotected(image),
  });

  return {
    upload: mutateAsync,
    isPending,
  };
};
