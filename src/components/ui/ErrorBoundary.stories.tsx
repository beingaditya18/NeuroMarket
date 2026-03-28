import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { ErrorBoundary, DefaultErrorFallback } from './ErrorBoundary';
import { Button } from './Button';
import { Card, CardContent, CardHeader, CardTitle } from './Card';

const meta: Meta<typeof ErrorBoundary> = {
  title: 'UI/ErrorBoundary',
  component: ErrorBoundary,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Error boundary component that catches JavaScript errors in child components and displays a fallback UI.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Component that throws an error for testing
const ErrorThrowingComponent = ({ shouldThrow = false }: { shouldThrow?: boolean }) => {
  if (shouldThrow) {
    throw new Error('This is a test error for demonstrating the ErrorBoundary');
  }
  
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Working Component</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This component is working normally and not throwing any errors.</p>
      </CardContent>
    </Card>
  );
};

// Component with a button to trigger errors
const ErrorTriggerComponent = () => {
  const [shouldThrow, setShouldThrow] = React.useState(false);
  
  if (shouldThrow) {
    throw new Error('User triggered error for testing ErrorBoundary');
  }
  
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Error Trigger Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>Click the button below to trigger an error and see the ErrorBoundary in action.</p>
        <Button 
          variant="destructive" 
          onClick={() => setShouldThrow(true)}
          className="w-full"
        >
          Trigger Error
        </Button>
      </CardContent>
    </Card>
  );
};

export const DefaultFallback: Story = {
  render: () => (
    <ErrorBoundary>
      <ErrorThrowingComponent shouldThrow={true} />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: 'ErrorBoundary with the default fallback UI when an error occurs.',
      },
    },
  },
};

export const WorkingComponent: Story = {
  render: () => (
    <ErrorBoundary>
      <ErrorThrowingComponent shouldThrow={false} />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: 'ErrorBoundary with a working component that doesn\'t throw errors.',
      },
    },
  },
};

export const CustomFallback: Story = {
  render: () => (
    <ErrorBoundary
      fallback={({ error, resetError }) => (
        <Card className="w-80 border-error">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 text-4xl">🚨</div>
            <CardTitle className="text-error">Custom Error Handler</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-center">
              Oops! Something went wrong with the AI model processing.
            </p>
            <div className="bg-error/10 border border-error/20 rounded-lg p-3">
              <p className="text-xs text-error font-mono">
                {error?.message || 'Unknown error occurred'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={resetError} className="flex-1">
                Try Again
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Reload
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    >
      <ErrorThrowingComponent shouldThrow={true} />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: 'ErrorBoundary with a custom fallback component for better UX.',
      },
    },
  },
};

export const WithErrorLogging: Story = {
  render: () => (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
        // In a real app, you would send this to your error reporting service
      }}
    >
      <ErrorThrowingComponent shouldThrow={true} />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: 'ErrorBoundary with error logging callback for monitoring.',
      },
    },
  },
};

export const InteractiveErrorTrigger: Story = {
  render: () => (
    <ErrorBoundary
      fallback={({ error, resetError }) => (
        <Card className="w-80 border-warning">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 text-4xl">⚠️</div>
            <CardTitle className="text-warning">Model Processing Error</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-center">
              The AI model encountered an error during processing. This could be due to:
            </p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Invalid input data format</li>
              <li>• Model loading failure</li>
              <li>• Network connectivity issues</li>
              <li>• Resource limitations</li>
            </ul>
            <div className="flex gap-2">
              <Button onClick={resetError} className="flex-1">
                Retry Processing
              </Button>
              <Button variant="outline">
                Report Issue
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    >
      <ErrorTriggerComponent />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example where you can trigger an error to see the ErrorBoundary in action.',
      },
    },
  },
};

export const NestedErrorBoundaries: Story = {
  render: () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Multiple Error Boundaries</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ErrorBoundary
          fallback={({ resetError }) => (
            <Card className="border-error">
              <CardContent className="p-6 text-center">
                <p className="text-error font-medium mb-2">Model 1 Failed</p>
                <Button size="sm" onClick={resetError}>Retry</Button>
              </CardContent>
            </Card>
          )}
        >
          <Card>
            <CardHeader>
              <CardTitle>AI Model 1</CardTitle>
            </CardHeader>
            <CardContent>
              <ErrorThrowingComponent shouldThrow={true} />
            </CardContent>
          </Card>
        </ErrorBoundary>
        
        <ErrorBoundary
          fallback={({ resetError }) => (
            <Card className="border-error">
              <CardContent className="p-6 text-center">
                <p className="text-error font-medium mb-2">Model 2 Failed</p>
                <Button size="sm" onClick={resetError}>Retry</Button>
              </CardContent>
            </Card>
          )}
        >
          <Card>
            <CardHeader>
              <CardTitle>AI Model 2</CardTitle>
            </CardHeader>
            <CardContent>
              <ErrorThrowingComponent shouldThrow={false} />
            </CardContent>
          </Card>
        </ErrorBoundary>
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Multiple ErrorBoundaries isolating errors in different components.',
      },
    },
  },
};

// Standalone DefaultErrorFallback story
export const StandaloneErrorFallback: Story = {
  render: () => (
    <DefaultErrorFallback 
      error={new Error('Sample error message for display')}
      resetError={() => console.log('Reset error clicked')}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'The default error fallback component displayed standalone.',
      },
    },
  },
};