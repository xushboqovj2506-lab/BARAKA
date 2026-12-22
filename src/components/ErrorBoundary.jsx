import { Component } from 'react';

// One broken window must not leave the driver with an empty page.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('BARAKA:', error, info?.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="crash-screen" role="alert">
        <h1>Sahifada xato yuz berdi</h1>
        <p>Ma’lumotlaringiz saqlangan. Sahifani qayta oching.</p>
        <button className="primary-btn" type="button" onClick={() => window.location.reload()}>Qayta ochish</button>
      </div>
    );
  }
}
