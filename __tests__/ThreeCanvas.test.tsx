import { render, screen } from '@testing-library/react';
import ThreeCanvas from '../components/ThreeCanvas';

describe('ThreeCanvas', () => {
  it('renders without crashing', () => {
    render(<ThreeCanvas />);
    const canvas = screen.getByTestId('three-canvas');
    expect(canvas).toBeInTheDocument();
  });
});
