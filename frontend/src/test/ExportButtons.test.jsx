import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import ExportButtons from '../panels/ExportButtons';
import { ThemeProvider } from '../ThemeContext';
import { LangProvider } from '../LangContext';

function Wrapper({ children }) {
  return (
    <ThemeProvider>
      <LangProvider>{children}</LangProvider>
    </ThemeProvider>
  );
}

describe('ExportButtons', () => {
  it('renders CSV and PDF buttons', () => {
    render(
      <Wrapper>
        <ExportButtons type="trades" />
      </Wrapper>
    );
    expect(screen.getByText(/CSV/)).toBeDefined();
    expect(screen.getByText(/PDF/)).toBeDefined();
  });
});
