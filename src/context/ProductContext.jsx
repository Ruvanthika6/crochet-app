import React, { createContext, useState, useContext, useEffect } from 'react';

// Initial products data
const initialProducts = [
  {
    id: 1,
    name: 'Summer Lace Shawl Pattern',
    description: 'Light and elegant shawl perfect for warm evenings',
    price: 1299.00,
    category_id: 5,
    stock_quantity: 100,
    difficulty_level: 'Intermediate',
    pattern_type: 'Shawl',
    materials_needed: 'DK weight yarn, 4.5mm hook',
    image_url: '/images/products/c1.jpg'
  },
  {
    id: 2,
    name: 'Cozy Afghan Blanket Pattern',
    description: 'Traditional granny square design in modern colors',
    price: 999.00,
    category_id: 3,
    stock_quantity: 100,
    difficulty_level: 'Beginner',
    pattern_type: 'Blanket',
    materials_needed: 'Worsted weight yarn, 5mm hook',
    image_url: '/images/products/c2.jpg'
  },
  {
    id: 3,
    name: 'Baby Cardigan Set Pattern',
    description: 'Adorable cardigan with matching hat and booties',
    price: 1549.00,
    category_id: 4,
    stock_quantity: 100,
    difficulty_level: 'Advanced',
    pattern_type: 'Baby Wear',
    materials_needed: 'Baby yarn, 3.5mm hook, buttons',
    image_url: '/images/products/c3.jpg'
  },
  {
    id: 4,
    name: 'Amigurumi Teddy Bear Kit',
    description: 'Complete kit to make a cute teddy bear',
    price: 2199.00,
    category_id: 2,
    stock_quantity: 50,
    difficulty_level: 'Intermediate',
    pattern_type: 'Toy',
    materials_needed: 'Cotton yarn, fiberfill, safety eyes',
    image_url: '/images/products/c4.jpg'
  },
  {
    id: 5,
    name: 'Boho Wall Hanging Pattern',
    description: 'Modern macrame-style wall decoration',
    price: 899.00,
    category_id: 3,
    stock_quantity: 100,
    difficulty_level: 'Beginner',
    pattern_type: 'Decor',
    materials_needed: 'Cotton cord, wooden dowel',
    image_url: '/images/products/c5.jpg'
  },
  {
    id: 6,
    name: 'Cozy Sweater Pattern',
    description: 'Warm oversized sweater with modern design',
    price: 1899.00,
    category_id: 1,
    stock_quantity: 60,
    difficulty_level: 'Advanced',
    pattern_type: 'Clothing',
    materials_needed: 'Chunky yarn, 6mm hook',
    image_url: '/images/products/c6.jpg'
  },
  {
    id: 7,
    name: 'Floral Market Bag',
    description: 'Sturdy and stylish bag with flower motifs',
    price: 699.00,
    category_id: 5,
    stock_quantity: 120,
    difficulty_level: 'Beginner',
    pattern_type: 'Bag',
    materials_needed: 'Cotton yarn, 4mm hook',
    image_url: '/images/products/c7.jpg'
  },
  {
    id: 8,
    name: 'Cute Bunny Amigurumi',
    description: 'Adorable plush bunny toy pattern',
    price: 1249.00,
    category_id: 2,
    stock_quantity: 75,
    difficulty_level: 'Intermediate',
    pattern_type: 'Toy',
    materials_needed: 'Acrylic yarn, safety eyes, fiberfill',
    image_url: '/images/products/c8.jpg'
  },
  {
    id: 9,
    name: 'Lacy Summer Top',
    description: 'Breathable crochet top perfect for beach days',
    price: 1399.00,
    category_id: 5,
    stock_quantity: 85,
    difficulty_level: 'Advanced',
    pattern_type: 'Clothing',
    materials_needed: 'Cotton blend yarn, 3.5mm hook',
    image_url: '/images/products/c9.jpg'
  },
  {
    id: 10,
    name: 'Boho Crossbody Bag',
    description: 'Trendy handmade bag with fringe details',
    price: 1649.00,
    category_id: 5,
    stock_quantity: 90,
    difficulty_level: 'Intermediate',
    pattern_type: 'Bag',
    materials_needed: 'Mixed yarn, leather strap, beads',
    image_url: '/images/products/c10.jpg'
  }
];

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    // Load from localStorage or use initial data
    const stored = localStorage.getItem('crochet_products');
    return stored ? JSON.parse(stored) : initialProducts;
  });

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem('crochet_products', JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Math.max(...products.map(p => p.id), 0) + 1
    };
    setProducts([...products, newProduct]);
    return newProduct;
  };

  const updateProduct = (id, updatedData) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, ...updatedData } : p
    ));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const getProductById = (id) => {
    return products.find(p => p.id === id);
  };

  const resetProducts = () => {
    setProducts(initialProducts);
    localStorage.setItem('crochet_products', JSON.stringify(initialProducts));
  };

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    resetProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContext;
