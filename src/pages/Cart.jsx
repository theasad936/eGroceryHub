import React from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Alert, InputGroup } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const [promoCode, setPromoCode] = React.useState('');
  const [discount, setDiscount] = React.useState(0);

  const subtotal = getCartTotal();
  const shipping = subtotal > 0 ? 2.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax - discount;

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, parseInt(newQuantity));
  };

  const handlePromoCode = (e) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === 'SAVE10') {
      setDiscount(subtotal * 0.1);
    } else {
      setDiscount(0);
      alert('Invalid promo code');
    }
  };

  return (
    <Container className="py-5">
      <Row>
        <Col>
          <h1 className="mb-4 fw-bold">Shopping Cart</h1>
        </Col>
      </Row>

      {cartItems.length === 0 ? (
        <Alert variant="info" className="text-center">
          <i className="bi bi-cart-x display-4 d-block mb-3"></i>
          <h4>Your cart is empty</h4>
          <p>Start adding some delicious groceries to your cart!</p>
          <Button variant="success" as={Link} to="/">
            Start Shopping
          </Button>
        </Alert>
      ) : (
        <Row>
          <Col lg={8}>
            <Card>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map(item => (
                      <tr key={item.id} className="cart-item">
                        <td>
                          <div className="d-flex align-items-center">
                            <img 
                              src={item.image} 
                              alt={item.name}
                              style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                              className="rounded me-3"
                            />
                            <div>
                              <h6 className="mb-0">{item.name}</h6>
                            </div>
                          </div>
                        </td>
                        <td>${item.price}</td>
                        <td>
                          <Form.Select 
                            value={item.quantity} 
                            style={{ width: '80px' }}
                            onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                          >
                            {[1,2,3,4,5,6,7,8,9,10].map(num => (
                              <option key={num} value={num}>{num}</option>
                            ))}
                          </Form.Select>
                        </td>
                        <td>${(item.price * item.quantity).toFixed(2)}</td>
                        <td>
                          <Button 
                            variant="outline-danger" 
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="sticky-top" style={{ top: '100px' }}>
              <Card.Body>
                <h5 className="mb-4 fw-bold">Order Summary</h5>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping:</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                {discount > 0 && (
                  <div className="d-flex justify-content-between mb-2 text-success">
                    <span>Discount:</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                
                <hr />
                
                <div className="d-flex justify-content-between mb-4">
                  <strong>Total:</strong>
                  <strong>${total.toFixed(2)}</strong>
                </div>

                <Button 
                  variant="success" 
                  size="lg" 
                  className="w-100 mb-3"
                  as={Link}
                  to="/checkout"
                >
                  <i className="bi bi-credit-card me-2"></i>
                  Proceed to Checkout
                </Button>

                <Button variant="outline-success" className="w-100" as={Link} to="/">
                  Continue Shopping
                </Button>
              </Card.Body>
            </Card>

            <Card className="mt-4">
              <Card.Body>
                <h6 className="mb-3 fw-bold">Promo Code</h6>
                <Form onSubmit={handlePromoCode}>
                  <InputGroup>
                    <Form.Control 
                      placeholder="Enter promo code" 
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <Button variant="outline-success" type="submit">Apply</Button>
                  </InputGroup>
                </Form>
                <small className="text-muted mt-2 d-block">Try: SAVE10</small>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default Cart;