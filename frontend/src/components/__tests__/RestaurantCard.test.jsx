import { BrowserRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import RestaurantCard from '../RestaurantCard';

describe('RestaurantCard', () => {
  it('renders restaurant info', () => {
    render(
      <BrowserRouter>
        <RestaurantCard restaurant={{ _id: '1', name: 'Testaurant', cuisine: 'Fusion', location: 'NYC' }} />
      </BrowserRouter>
    );
    expect(screen.getByText('Testaurant')).toBeInTheDocument();
    expect(screen.getByText('Fusion')).toBeInTheDocument();
  });
});

