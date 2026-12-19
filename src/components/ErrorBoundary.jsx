import { Component } from 'react'

// Used around WebGL so a device without WebGL falls back to CSS instead of a blank page.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.warn('3D scene disabled:', error && error.message)
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children
  }
}
