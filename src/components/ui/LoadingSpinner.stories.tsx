import type { Meta, StoryObj } from '@storybook/react';
import { LoadingSpinner, LoadingState } from './LoadingSpinner';
import { Button } from './Button';
import { Card, CardContent, CardHeader, CardTitle } from './Card';

const meta: Meta<typeof LoadingSpinner> = {
  title: 'UI/LoadingSpinner',
  component: LoadingSpinner,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Loading spinner components for indicating loading states with different sizes and contexts.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the loading spinner',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: {
    size: 'sm',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="text-center">
        <LoadingSpinner size="sm" />
        <p className="mt-2 text-sm text-muted-foreground">Small</p>
      </div>
      <div className="text-center">
        <LoadingSpinner size="md" />
        <p className="mt-2 text-sm text-muted-foreground">Medium</p>
      </div>
      <div className="text-center">
        <LoadingSpinner size="lg" />
        <p className="mt-2 text-sm text-muted-foreground">Large</p>
      </div>
    </div>
  ),
};

export const WithCustomColors: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="text-center">
        <LoadingSpinner className="text-primary" />
        <p className="mt-2 text-sm text-muted-foreground">Primary</p>
      </div>
      <div className="text-center">
        <LoadingSpinner className="text-success" />
        <p className="mt-2 text-sm text-muted-foreground">Success</p>
      </div>
      <div className="text-center">
        <LoadingSpinner className="text-warning" />
        <p className="mt-2 text-sm text-muted-foreground">Warning</p>
      </div>
      <div className="text-center">
        <LoadingSpinner className="text-error" />
        <p className="mt-2 text-sm text-muted-foreground">Error</p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Loading spinners with different color themes.',
      },
    },
  },
};

// LoadingState component stories
const LoadingStateStory: Meta<typeof LoadingState> = {
  title: 'UI/LoadingState',
  component: LoadingState,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A wrapper component that shows loading state or content based on loading prop.',
      },
    },
  },
  tags: ['autodocs'],
};

export const LoadingStateDefault: StoryObj<typeof LoadingState> = {
  render: () => (
    <LoadingState loading={true}>
      <div className="w-64 h-32 bg-muted rounded-lg flex items-center justify-center">
        <p>This content is hidden while loading</p>
      </div>
    </LoadingState>
  ),
  parameters: {
    docs: {
      description: {
        story: 'LoadingState component showing the default loading spinner.',
      },
    },
  },
};

export const LoadingStateWithContent: StoryObj<typeof LoadingState> = {
  render: () => (
    <LoadingState loading={false}>
      <Card className="w-80">
        <CardHeader>
          <CardTitle>Model Loaded</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This content is shown when loading is false.</p>
        </CardContent>
      </Card>
    </LoadingState>
  ),
  parameters: {
    docs: {
      description: {
        story: 'LoadingState component showing content when not loading.',
      },
    },
  },
};

export const LoadingStateCustomFallback: StoryObj<typeof LoadingState> = {
  render: () => (
    <LoadingState 
      loading={true}
      fallback={
        <div className="flex flex-col items-center gap-4 p-8">
          <LoadingSpinner size="lg" className="text-primary" />
          <div className="text-center">
            <p className="font-medium">Loading AI Model</p>
            <p className="text-sm text-muted-foreground">This may take a few seconds...</p>
          </div>
        </div>
      }
    >
      <div className="w-64 h-32 bg-muted rounded-lg">
        Hidden content
      </div>
    </LoadingState>
  ),
  parameters: {
    docs: {
      description: {
        story: 'LoadingState with custom loading fallback content.',
      },
    },
  },
};

export const InButtonExample: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button>
        <LoadingSpinner size="sm" className="mr-2" />
        Loading...
      </Button>
      <Button loading>
        Processing
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Loading spinners used within buttons.',
      },
    },
  },
};

export const InCardExample: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="w-80">
        <CardHeader>
          <CardTitle>Loading Model Data</CardTitle>
        </CardHeader>
        <CardContent>
          <LoadingState loading={true}>
            <div>Model information would appear here</div>
          </LoadingState>
        </CardContent>
      </Card>
      
      <Card className="w-80">
        <CardHeader>
          <CardTitle>Model Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <LoadingState 
            loading={true}
            fallback={
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <LoadingSpinner size="sm" />
                  <span className="text-sm text-muted-foreground">Loading analytics...</span>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded animate-pulse"></div>
                  <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
                  <div className="h-4 bg-muted rounded animate-pulse w-1/2"></div>
                </div>
              </div>
            }
          >
            <div>Analytics data would appear here</div>
          </LoadingState>
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Loading states used within card components.',
      },
    },
  },
};

export const SkeletonLoading: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-muted rounded w-full"></div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="animate-pulse space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-muted rounded-full"></div>
            <div className="space-y-2 flex-1">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
            </div>
          </div>
          <div className="h-20 bg-muted rounded"></div>
          <div className="flex gap-2">
            <div className="h-8 bg-muted rounded flex-1"></div>
            <div className="h-8 bg-muted rounded w-20"></div>
          </div>
        </div>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading pattern as an alternative to spinners.',
      },
    },
  },
};

// Export LoadingState stories under the same meta
export { LoadingStateStory };