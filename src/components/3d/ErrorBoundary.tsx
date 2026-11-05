/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { WebGlFallback } from './WebGlFallback';

interface Props {
  fallbackType: 'farm' | 'weather' | 'irrigation' | 'leaf';
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class SceneErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn("3D Scene caught error, rendering fallback:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return <WebGlFallback type={this.props.fallbackType} />;
    }

    return this.props.children;
  }
}
