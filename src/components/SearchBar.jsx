import React, { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <Form onSubmit={handleSubmit} className="search-bar">
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Search for groceries, fruits, vegetables..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button variant="success" type="submit">
          <i className="bi bi-search"></i> Search
        </Button>
      </InputGroup>
    </Form>
  );
}

export default SearchBar;