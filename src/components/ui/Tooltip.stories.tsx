import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './Tooltip';
import { Button } from './Button';
import { Badge } from './Badge';
import { Card, CardContent, CardHeader, CardTitle } from './Card';

const meta: Meta<typeof Tooltip> = {
  title: 'UI/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Tooltip component that displays helpful information on hover or focus. Supports multiple positions and alignments.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    side: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Position of the tooltip relative to trigger',
    },
    align: {
      control: { type: 'select' },
      options: ['start', 'center', 'end'],
      description: 'Alignment of the tooltip',
    },
    delay: {
      control: { type: 'number' },
      description: 'Delay in milliseconds before showing tooltip',
    },
    content: {
      control: { type: 'text' },
      description: 'Tooltip content',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    content: 'This is a helpful tooltip',
    children: <Button>Hover me</Button>,
  },
};

export const Top: Story = {
  args: {
    content: 'Tooltip on top',
    side: 'top',
    children: <Button>Top tooltip</Button>,
  },
};

export const Bottom: Story = {
  args: {
    content: 'Tooltip on bottom',
    side: 'bottom',
    children: <Button>Bottom tooltip</Button>,
  },
};

export const Left: Story = {
  args: {
    content: 'Tooltip on left',
    side: 'left',
    children: <Button>Left tooltip</Button>,
  },
};

export const Right: Story = {
  args: {
    content: 'Tooltip on right',
    side: 'right',
    children: <Button>Right tooltip</Button>,
  },
};

export const AllSides: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-8">
      <Tooltip content="Top tooltip" side="top">
        <Button>Top</Button>
      </Tooltip>
      
      <Tooltip content="Right tooltip" side="right">
        <Button>Right</Button>
      </Tooltip>
      
      <Tooltip content="Bottom tooltip" side="bottom">
        <Button>Bottom</Button>
      </Tooltip>
      
      <Tooltip content="Left tooltip" side="left">
        <Button>Left</Button>
      </Tooltip>
    </div>
  ),
};

export const WithRichContent: Story = {
  render: () => (
    <Tooltip
      content={
        <div className="space-y-2">
          <div className="font-semibold">ResNet-50 Model</div>
          <div className="text-sm">
            <div>Accuracy: 94.2%</div>
            <div>Size: 25.6 MB</div>
            <div>Format: ONNX</div>
          </div>
        </div>
      }
      side="top"
    >
      <Button>Model Info</Button>
    </Tooltip>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Tooltip with rich content including multiple lines and formatting.',
      },
    },
  },
};

export const WithBadge: Story = {
  render: () => (
    <div className="flex gap-4">
      <Tooltip content="This model is currently active and available for use">
        <Badge variant="success">Active</Badge>
      </Tooltip>
      
      <Tooltip content="This model is currently being trained">
        <Badge variant="warning">Training</Badge>
      </Tooltip>
      
      <Tooltip content="This model has been deprecated and is no longer recommended">
        <Badge variant="error">Deprecated</Badge>
      </Tooltip>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Tooltips on badges to explain status meanings.',
      },
    },
  },
};

export const ModelCardWithTooltips: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>ResNet-50</CardTitle>
          <div className="flex gap-2">
            <Tooltip content="This model has been verified by our team">
              <Badge variant="success">Verified</Badge>
            </Tooltip>
            <Tooltip content="This model supports GPU acceleration">
              <Badge variant="outline">GPU</Badge>
            </Tooltip>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <Tooltip content="Model accuracy on ImageNet validation set">
              <span className="text-muted-foreground cursor-help border-b border-dotted">
                Accuracy:
              </span>
            </Tooltip>
            <span>94.2%</span>
          </div>
          
          <div className="flex justify-between">
            <Tooltip content="Total number of times this model has been used">
              <span className="text-muted-foreground cursor-help border-b border-dotted">
                Usage:
              </span>
            </Tooltip>
            <span>1,234</span>
          </div>
          
          <div className="flex justify-between">
            <Tooltip content="Cost per inference in ETH">
              <span className="text-muted-foreground cursor-help border-b border-dotted">
                Price:
              </span>
            </Tooltip>
            <span>0.01 ETH</span>
          </div>
          
          <div className="flex justify-between">
            <Tooltip content="Average user rating out of 5 stars">
              <span className="text-muted-foreground cursor-help border-b border-dotted">
                Rating:
              </span>
            </Tooltip>
            <span>4.8/5</span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Tooltip content="Start using this model immediately">
            <Button className="flex-1">Use Model</Button>
          </Tooltip>
          <Tooltip content="View detailed information and documentation">
            <Button variant="outline">Details</Button>
          </Tooltip>
        </div>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Model card with tooltips explaining various metrics and actions.',
      },
    },
  },
};

export const HelpIcons: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium">Model Name</label>
        <Tooltip content="Choose a descriptive name that helps users understand what your model does">
          <svg className="w-4 h-4 text-muted-foreground cursor-help" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </Tooltip>
      </div>
      
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium">Price (ETH)</label>
        <Tooltip content="Set the price users will pay for each inference. Consider your model's complexity and value.">
          <svg className="w-4 h-4 text-muted-foreground cursor-help" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </Tooltip>
      </div>
      
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium">Public Model</label>
        <Tooltip content="Public models are discoverable by all users. Private models are only accessible via direct link.">
          <svg className="w-4 h-4 text-muted-foreground cursor-help" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </Tooltip>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Help icons with tooltips for form fields and labels.',
      },
    },
  },
};

export const LongDelay: Story = {
  args: {
    content: 'This tooltip has a longer delay',
    delay: 1000,
    children: <Button>Long delay (1s)</Button>,
  },
  parameters: {
    docs: {
      description: {
        story: 'Tooltip with custom delay timing.',
      },
    },
  },
};

export const NoDelay: Story = {
  args: {
    content: 'This tooltip appears immediately',
    delay: 0,
    children: <Button>No delay</Button>,
  },
  parameters: {
    docs: {
      description: {
        story: 'Tooltip that appears immediately without delay.',
      },
    },
  },
};

export const AlignmentVariations: Story = {
  render: () => (
    <div className="space-y-8 p-8">
      <div>
        <h3 className="text-sm font-medium mb-4">Top alignment variations</h3>
        <div className="flex gap-4">
          <Tooltip content="Start aligned tooltip" side="top" align="start">
            <Button>Start</Button>
          </Tooltip>
          <Tooltip content="Center aligned tooltip" side="top" align="center">
            <Button>Center</Button>
          </Tooltip>
          <Tooltip content="End aligned tooltip" side="top" align="end">
            <Button>End</Button>
          </Tooltip>
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium mb-4">Right alignment variations</h3>
        <div className="flex flex-col gap-4 items-start">
          <Tooltip content="Start aligned tooltip" side="right" align="start">
            <Button>Start</Button>
          </Tooltip>
          <Tooltip content="Center aligned tooltip" side="right" align="center">
            <Button>Center</Button>
          </Tooltip>
          <Tooltip content="End aligned tooltip" side="right" align="end">
            <Button>End</Button>
          </Tooltip>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different alignment options for tooltip positioning.',
      },
    },
  },
};