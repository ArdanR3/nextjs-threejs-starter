import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ThreeCanvas from '../components/ThreeCanvas';

/**
 * Basic sanity test for the ThreeCanvas component.
 * It verifies that the canvas element is rendered and that the component
 * does not throw during mount.
 */

test('renders ThreeCanvas without crashing', () => {
  render(<ThreeCanvas />);
  const canvas = screen.getByTestId('three-canvas');
  expect(canvas).toBeInTheDocument();
});
