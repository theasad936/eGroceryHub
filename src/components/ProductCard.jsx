import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

function ProductCard({ product, onAddToCart }) {
  return (
    <Card className="product-card">
      <div style={{ overflow: 'hidden', height: '200px' }}>
        <Card.Img 
          variant="top" 
          src={product.image} 
          style={{ height: '200px', objectFit: 'cover', width: '100%' }}
        />
      </div>
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="primary" className="px-3 py-2" style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' }}>{product.category}</Badge>
        </div>
        <Card.Title className="fw-bold mb-2">{product.name}</Card.Title>
        <Card.Text className="text-muted mb-3">
          {product.description}
        </Card.Text>
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0 fw-bold" style={{ color: '#8b5cf6' }}>${product.price.toFixed(2)}</h5>
            <Button 
              variant="primary" 
              size="sm"
              onClick={() => onAddToCart(product)}
              className="px-3"
              style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)', border: 'none' }}
            >
              <i className="bi bi-cart-plus me-1"></i> Add to Cart
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;