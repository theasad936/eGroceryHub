import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';

function Home() {
  const [searchResults, setSearchResults] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { addToCart } = useCart();

  // Sample grocery data
  const groceryProducts = [
    {
      id: 1,
      name: 'Fresh Apples',
      price: 2.99,
      category: 'Fruits',
      image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Fresh red apples, perfect for snacks'
    },
    {
      id: 2,
      name: 'Organic Bananas',
      price: 1.49,
      category: 'Fruits',
      image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Organic bananas, rich in potassium'
    },
    {
      id: 3,
      name: 'Carrots',
      price: 0.99,
      category: 'Vegetables',
      image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Fresh carrots, great for cooking'
    },
    {
      id: 4,
      name: 'Milk',
      price: 3.49,
      category: 'Dairy',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Fresh whole milk, 1 gallon'
    },
    {
      id: 5,
      name: 'Whole Wheat Bread',
      price: 2.29,
      category: 'Bakery',
      image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Healthy whole wheat bread'
    },
    {
      id: 6,
      name: 'Eggs',
      price: 4.99,
      category: 'Dairy',
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Farm fresh eggs, dozen'
    },
    {
      id: 7,
      name: 'Fresh Strawberries',
      price: 4.99,
      category: 'Fruits',
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Sweet and juicy strawberries'
    },
    {
      id: 8,
      name: 'Broccoli',
      price: 2.49,
      category: 'Vegetables',
      image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Fresh green broccoli, rich in vitamins'
    },
    {
      id: 9,
      name: 'Chicken Breast',
      price: 8.99,
      category: 'Meat',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Premium chicken breast, 1 lb'
    },
    {
      id: 10,
      name: 'Orange Juice',
      price: 3.99,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Fresh squeezed orange juice, 32 oz'
    },
    {
      id: 11,
      name: 'Greek Yogurt',
      price: 5.49,
      category: 'Dairy',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Creamy Greek yogurt, 32 oz'
    },
    {
      id: 12,
      name: 'Fresh Spinach',
      price: 2.99,
      category: 'Vegetables',
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Organic fresh spinach, 1 lb'
    },
    {
      id: 13,
      name: 'Potato Chips',
      price: 3.99,
      category: 'Snacks',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Crispy potato chips, family size'
    },
    {
      id: 14,
      name: 'Frozen Pizza',
      price: 6.99,
      category: 'Frozen',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Delicious frozen pizza, 12 inch'
    },
    {
      id: 15,
      name: 'Organic Tomatoes',
      price: 3.49,
      category: 'Organic',
      image: 'https://images.unsplash.com/photo-1546470427-e26264be0b28?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Fresh organic tomatoes, 1 lb'
    },
    {
      id: 16,
      name: 'Black Pepper',
      price: 4.99,
      category: 'Spices',
      image: 'https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Premium ground black pepper, 8 oz'
    },
    {
      id: 17,
      name: 'Brown Rice',
      price: 5.99,
      category: 'Grains',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Organic brown rice, 2 lb bag'
    },
    {
      id: 18,
      name: 'Fresh Salmon',
      price: 12.99,
      category: 'Seafood',
      image: 'https://images.unsplash.com/photo-1544943910-5c6c6c0bf5e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Fresh Atlantic salmon fillet, 1 lb'
    },
    {
      id: 19,
      name: 'Fresh Oranges',
      price: 3.99,
      category: 'Fruits',
      image: 'https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Sweet and juicy oranges, 3 lb bag'
    },
    {
      id: 20,
      name: 'Fresh Lettuce',
      price: 1.99,
      category: 'Vegetables',
      image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Crisp fresh lettuce, 1 head'
    },
    {
      id: 21,
      name: 'Croissants',
      price: 4.99,
      category: 'Bakery',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Buttery French croissants, pack of 4'
    },
    {
      id: 22,
      name: 'Coca Cola',
      price: 2.99,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Classic Coca Cola, 2 liter bottle'
    },
    {
      id: 23,
      name: 'Ground Beef',
      price: 7.99,
      category: 'Meat',
      image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Fresh ground beef, 1 lb'
    },
    {
      id: 24,
      name: 'Ice Cream',
      price: 5.99,
      category: 'Frozen',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      description: 'Premium vanilla ice cream, 1.5 quart'
    }
  ];

  const categories = [
    { name: 'Fruits', icon: '🍎', count: 45 },
    { name: 'Vegetables', icon: '🥦', count: 38 },
    { name: 'Dairy', icon: '🥛', count: 22 },
    { name: 'Meat', icon: '🍗', count: 15 },
    { name: 'Bakery', icon: '🍞', count: 28 },
    { name: 'Beverages', icon: '🥤', count: 35 },
    { name: 'Snacks', icon: '🍿', count: 42 },
    { name: 'Frozen', icon: '🧊', count: 30 },
    { name: 'Organic', icon: '🌱', count: 25 },
    { name: 'Spices', icon: '🌶️', count: 18 },
    { name: 'Grains', icon: '🌾', count: 20 },
    { name: 'Seafood', icon: '🦐', count: 12 }
  ];

  const handleSearch = (searchTerm) => {
    const results = groceryProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSearchResults(results);
    setSelectedCategory(null);
  };

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    const filtered = groceryProducts.filter(product => 
      product.category === categoryName
    );
    setSearchResults(filtered);
  };

  const handleClearFilter = () => {
    setSelectedCategory(null);
    setSearchResults([]);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const displayProducts = searchResults.length > 0 || selectedCategory 
    ? searchResults 
    : groceryProducts;

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section text-center">
        <Container>
          <h1 className="display-4 fw-bold mb-4">Welcome to eGroceryHub</h1>
          <p className="lead mb-4">Fresh groceries delivered to your doorstep</p>
          
          <SearchBar onSearch={handleSearch} />
        </Container>
      </section>

      {/* Categories Section */}
      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <h2 className="text-center mb-0">Shop by Category</h2>
            {selectedCategory && (
              <Button 
                variant="outline-primary" 
                onClick={handleClearFilter}
                className="ms-auto"
              >
                <i className="bi bi-x-circle me-1"></i>
                Clear Filter
              </Button>
            )}
          </div>
          <Row>
            {categories.map((category, index) => (
              <Col md={4} lg={3} xl={2} key={index} className="mb-4">
                <Card 
                  className={`category-card text-center h-100 ${selectedCategory === category.name ? 'active-category' : ''}`}
                  onClick={() => handleCategoryClick(category.name)}
                  style={{ cursor: 'pointer' }}
                >
                  <Card.Body>
                    <div className="display-4 mb-2">{category.icon}</div>
                    <Card.Title>{category.name}</Card.Title>
                    <Card.Text className="text-muted">
                      {category.count} items
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          {selectedCategory && (
            <div className="text-center mt-4">
              <p className="text-muted">
                Showing products in <strong>{selectedCategory}</strong> category
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Products Section */}
      <section className="py-5 bg-light">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>{selectedCategory ? `${selectedCategory} Products` : 'Featured Products'}</h2>
            {(searchResults.length > 0 || selectedCategory) && (
              <p className="text-muted">
                Found {displayProducts.length} {displayProducts.length === 1 ? 'result' : 'results'}
              </p>
            )}
          </div>

          {showAlert && (
            <Alert variant="success" className="text-center" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)', borderColor: '#8b5cf6', color: '#7c3aed' }}>
              <i className="bi bi-check-circle-fill me-2"></i>
              Product added to cart successfully!
            </Alert>
          )}

          <Row>
            {displayProducts.map(product => (
              <Col lg={4} md={6} key={product.id} className="mb-4">
                <ProductCard 
                  product={product} 
                  onAddToCart={handleAddToCart}
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Home;