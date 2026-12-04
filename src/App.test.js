import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import App from './App';

test('renders the greeting into the page', () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  try {
    act(() => {
      ReactDOM.render(<App />, container);
    });
    expect(container.firstElementChild.tagName).toBe('DIV');
    expect(container.textContent).toBe('Hello World');
  } finally {
    act(() => {
      ReactDOM.unmountComponentAtNode(container);
    });
    container.remove();
  }
});
