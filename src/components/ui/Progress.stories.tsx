import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Progress } from './Progress';
import { Card, CardContent, CardHeader, CardTitle } from './Card';
import { Button } from './Button';

const meta: Meta<typeof Progress> = {
  title: 'UI/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Progress bar component for showing completion status with different variants and sizes.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: 'Current progress value',
    },
    max: {
      control: { type: 'number' },
      description: 'Maximum value for progress calculation',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the progress bar',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'success', 'warning', 'error'],
      description: 'Color variant of the progress bar',
    },
    showLabel: {
      control: { type: 'boolean' },
      description: 'Show progress label and percentage',
    },
    label: {
      control: { type: 'text' },
      description: 'Custom label text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 65,
  },
};

export const WithLabel: Story = {
  args: {
    value: 75,
    showLabel: true,
    label: 'Model Training',
  },
};

export const Small: Story = {
  args: {
    value: 45,
    size: 'sm',
    showLabel: true,
    label: 'Upload Progress',
  },
};

export const Large: Story = {
  args: {
    value: 80,
    size: 'lg',
    showLabel: true,
    label: 'Processing',
  },
};

export const Success: Story = {
  args: {
    value: 100,
    variant: 'success',
    showLabel: true,
    label: 'Completed',
  },
};

export const Warning: Story = {
  args: {
    value: 85,
    variant: 'warning',
    showLabel: true,
    label: 'High Usage',
  },
};

export const Error: Story = {
  args: {
    value: 25,
    variant: 'error',
    showLabel: true,
    label: 'Failed',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="w-80 space-y-6">
      <Progress value={65} variant="default" showLabel label="Default Progress" />
      <Progress value={100} variant="success" showLabel label="Success" />
      <Progress value={75} variant="warning" showLabel label="Warning" />
      <Progress value={30} variant="error" showLabel label="Error" />
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="w-80 space-y-6">
      <Progress value={65} size="sm" showLabel label="Small Progress" />
      <Progress value={65} size="md" showLabel label="Medium Progress" />
      <Progress value={65} size="lg" showLabel label="Large Progress" />
    </div>
  ),
};

export const InteractiveProgress: Story = {
  render: () => {
    const [progress, setProgress] = useState(0);
    
    const startProgress = () => {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 100);
    };
    
    return (
      <div className="w-80 space-y-4">
        <Progress 
          value={progress} 
          showLabel 
          label="Simulated Progress"
          variant={progress === 100 ? 'success' : 'default'}
        />
        <div className="flex gap-2">
          <Button onClick={startProgress} className="flex-1">
            Start Progress
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setProgress(0)}
          >
            Reset
          </Button>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive progress bar that you can start and reset.',
      },
    },
  },
};

export const ModelTrainingProgress: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Model Training Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Progress 
            value={100} 
            variant="success" 
            showLabel 
            label="Data Preprocessing" 
          />
          <Progress 
            value={75} 
            variant="default" 
            showLabel 
            label="Model Training" 
          />
          <Progress 
            value={0} 
            variant="default" 
            showLabel 
            label="Model Validation" 
          />
          <Progress 
            value={0} 
            variant="default" 
            showLabel 
            label="Model Deployment" 
          />
        </div>
        
        <div className="pt-4 border-t">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-sm text-muted-foreground">44%</span>
          </div>
          <Progress value={44} size="lg" />
        </div>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Multi-step progress tracking for AI model training pipeline.',
      },
    },
  },
};

export const FileUploadProgress: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">resnet50_model.onnx</p>
              <p className="text-xs text-muted-foreground">45.2 MB</p>
            </div>
          </div>
          <Progress value={85} size="sm" showLabel />
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-success/10 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">bert_base_model.pt</p>
              <p className="text-xs text-muted-foreground">438 MB</p>
            </div>
          </div>
          <Progress value={100} variant="success" size="sm" showLabel />
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-error/10 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">large_model.bin</p>
              <p className="text-xs text-muted-foreground">2.1 GB - File too large</p>
            </div>
          </div>
          <Progress value={15} variant="error" size="sm" showLabel />
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'File upload progress with different states (uploading, completed, failed).',
      },
    },
  },
};

export const CustomMaxValue: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <Progress 
        value={750} 
        max={1000} 
        showLabel 
        label="API Calls Used" 
      />
      <Progress 
        value={3} 
        max={5} 
        showLabel 
        label="Models Uploaded" 
      />
      <Progress 
        value={12.5} 
        max={50} 
        showLabel 
        label="Storage Used (GB)" 
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Progress bars with custom maximum values for different metrics.',
      },
    },
  },
};