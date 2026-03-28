import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './Skeleton';
import { Card, CardContent, CardHeader } from './Card';

const meta: Meta<typeof Skeleton> = {
  title: 'UI/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Skeleton loading placeholders for better perceived performance while content is loading.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['text', 'circular', 'rectangular'],
      description: 'Shape variant of the skeleton',
    },
    width: {
      control: { type: 'text' },
      description: 'Width of the skeleton (CSS value or number in px)',
    },
    height: {
      control: { type: 'text' },
      description: 'Height of the skeleton (CSS value or number in px)',
    },
    lines: {
      control: { type: 'number' },
      description: 'Number of text lines (only for text variant)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  args: {
    variant: 'text',
    width: '200px',
  },
};

export const MultipleLines: Story = {
  args: {
    variant: 'text',
    lines: 3,
    width: '300px',
  },
};

export const Circular: Story = {
  args: {
    variant: 'circular',
    width: 64,
    height: 64,
  },
};

export const Rectangular: Story = {
  args: {
    variant: 'rectangular',
    width: 200,
    height: 120,
  },
};

export const ModelCardSkeleton: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Skeleton variant="circular" width={40} height={40} />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton variant="rectangular" width="100%" height={120} />
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <Skeleton variant="text" width="30%" />
            <Skeleton variant="text" width="20%" />
          </div>
          <div className="flex justify-between">
            <Skeleton variant="text" width="25%" />
            <Skeleton variant="text" width="35%" />
          </div>
          <div className="flex justify-between">
            <Skeleton variant="text" width="20%" />
            <Skeleton variant="text" width="30%" />
          </div>
        </div>
        
        <div className="flex gap-2 pt-2">
          <Skeleton variant="rectangular" width="100%" height={36} />
          <Skeleton variant="rectangular" width={80} height={36} />
        </div>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Complete skeleton for an AI model card while loading.',
      },
    },
  },
};

export const UserProfileSkeleton: Story = {
  render: () => (
    <div className="w-96 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Skeleton variant="circular" width={80} height={80} />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="80%" />
        </div>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="text-center space-y-2">
            <Skeleton variant="text" width="100%" />
            <Skeleton variant="text" width="60%" className="mx-auto" />
          </div>
        ))}
      </div>
      
      {/* Content */}
      <div className="space-y-4">
        <Skeleton variant="text" lines={4} />
        <Skeleton variant="rectangular" width="100%" height={200} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'User profile skeleton with avatar, stats, and content areas.',
      },
    },
  },
};

export const ModelListSkeleton: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-4xl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <Skeleton variant="text" width={200} />
        <div className="flex gap-2">
          <Skeleton variant="rectangular" width={100} height={36} />
          <Skeleton variant="rectangular" width={120} height={36} />
        </div>
      </div>
      
      {/* Filters */}
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} variant="rectangular" width={80} height={32} />
        ))}
      </div>
      
      {/* Model Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Skeleton variant="circular" width={32} height={32} />
                <div className="flex-1 space-y-1">
                  <Skeleton variant="text" width="80%" />
                  <Skeleton variant="text" width="60%" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton variant="rectangular" width="100%" height={80} />
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Skeleton variant="text" width="40%" />
                  <Skeleton variant="text" width="30%" />
                </div>
                <div className="flex justify-between">
                  <Skeleton variant="text" width="35%" />
                  <Skeleton variant="text" width="25%" />
                </div>
              </div>
              <Skeleton variant="rectangular" width="100%" height={32} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Complete marketplace listing skeleton with filters and model grid.',
      },
    },
  },
};

export const DashboardSkeleton: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-6xl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Skeleton variant="text" width={300} />
          <Skeleton variant="text" width={200} />
        </div>
        <Skeleton variant="rectangular" width={120} height={40} />
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="p-6 space-y-2">
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" />
              <Skeleton variant="text" width="80%" />
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <Skeleton variant="text" width="50%" />
          </CardHeader>
          <CardContent>
            <Skeleton variant="rectangular" width="100%" height={200} />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <Skeleton variant="text" width="60%" />
          </CardHeader>
          <CardContent>
            <Skeleton variant="rectangular" width="100%" height={200} />
          </CardContent>
        </Card>
      </div>
      
      {/* Table */}
      <Card>
        <CardHeader>
          <Skeleton variant="text" width="40%" />
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-4 py-2">
              <Skeleton variant="circular" width={32} height={32} />
              <div className="flex-1 grid grid-cols-4 gap-4">
                <Skeleton variant="text" />
                <Skeleton variant="text" />
                <Skeleton variant="text" />
                <Skeleton variant="text" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Complete dashboard skeleton with stats, charts, and data table.',
      },
    },
  },
};