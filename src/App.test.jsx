import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(() => {
  window.history.replaceState({}, '', '/');
});

describe('storefront journeys', () => {
  it('adds a cake to the bag and opens an accessible cart summary', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'Add to bag' })[0]);
    await user.click(screen.getByRole('button', { name: 'Open your bag, 1 item' }));

    const dialog = screen.getByRole('dialog', { name: 'Your bag' });
    expect(within(dialog).getByText('Pineapple Cake')).toBeInTheDocument();
    expect(within(dialog).getByText('$52.99')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: 'Request this order' })).toBeInTheDocument();
  });

  it('rejects invalid quantities before adding an item', async () => {
    const user = userEvent.setup();
    render(<App />);

    const quantity = screen.getAllByRole('spinbutton', { name: 'Quantity' })[0];
    await user.clear(quantity);
    await user.type(quantity, '6');
    await user.click(screen.getAllByRole('button', { name: 'Add to bag' })[0]);

    expect(screen.getByRole('alert')).toHaveTextContent('Choose a quantity between 1 and 5.');
    expect(screen.getByRole('button', { name: 'Open your bag, 0 items' })).toBeInTheDocument();
  });

  it('routes from a product detail to a prefilled order request', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: 'View Pineapple Cake' }));
    expect(screen.getByRole('heading', { name: 'Pineapple Cake' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ask about this cake' }));

    expect(screen.getByRole('heading', { name: 'Request an order' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Your request' })).toBeInTheDocument();
    expect(screen.getByText('Pineapple Cake')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Message us on Instagram/ })).toHaveAttribute(
      'href',
      'https://www.instagram.com/pranshu__bakery/'
    );
    expect(screen.queryByRole('link', { name: /Call us/ })).not.toBeInTheDocument();
    expect(document.title).toBe('Request an order | Weekend Cakes');
  });

  it('closes the cart with Escape and restores focus to its trigger', async () => {
    const user = userEvent.setup();
    render(<App />);
    const cartTrigger = screen.getByRole('button', { name: 'Open your bag, 0 items' });

    await user.click(cartTrigger);
    expect(screen.getByRole('dialog', { name: 'Your bag' })).toBeInTheDocument();
    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(cartTrigger).toHaveFocus();
  });
});
