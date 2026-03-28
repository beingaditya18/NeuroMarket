import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './Switch';
import { Card, CardContent, CardHeader, CardTitle } from './Card';

const meta: Meta<typeof Switch> = {
  title: 'UI/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Toggle switch component for binary settings with labels and descriptions.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the switch',
    },
    label: {
      control: { type: 'text' },
      description: 'Label text for the switch',
    },
    description: {
      control: { type: 'text' },
      description: 'Description text below the label',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disable the switch',
    },
    defaultChecked: {
      control: { type: 'boolean' },
      description: 'Default checked state',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithLabel: Story = {
  args: {
    label: 'Enable notifications',
  },
};

export const WithDescription: Story = {
  args: {
    label: 'Public profile',
    description: 'Make your profile visible to other users in the marketplace',
  },
};

export const Checked: Story = {
  args: {
    label: 'Auto-save',
    description: 'Automatically save your work',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Premium feature',
    description: 'This feature requires a premium subscription',
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'System setting',
    description: 'This setting is managed by your administrator',
    disabled: true,
    defaultChecked: true,
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Compact switch',
    description: 'Small size for dense layouts',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large switch',
    description: 'Large size for better accessibility',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="space-y-6">
      <Switch size="sm" label="Small" description="Small size switch" />
      <Switch size="md" label="Medium" description="Medium size switch (default)" />
      <Switch size="lg" label="Large" description="Large size switch" />
    </div>
  ),
};

export const SettingsPanel: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Account Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Switch
          label="Email notifications"
          description="Receive email updates about your models and transactions"
          defaultChecked={true}
        />
        
        <Switch
          label="Public profile"
          description="Make your profile visible to other users"
          defaultChecked={false}
        />
        
        <Switch
          label="Auto-approve model usage"
          description="Automatically approve requests to use your models"
          defaultChecked={false}
        />
        
        <Switch
          label="Analytics tracking"
          description="Help us improve by sharing anonymous usage data"
          defaultChecked={true}
        />
        
        <Switch
          label="Two-factor authentication"
          description="Add an extra layer of security to your account"
          defaultChecked={false}
        />
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Settings panel with multiple switches for different preferences.',
      },
    },
  },
};

export const ModelSettings: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Model Configuration</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Switch
          label="Model is active"
          description="Allow users to discover and use this model"
          defaultChecked={true}
        />
        
        <Switch
          label="Require approval"
          description="Manually approve each usage request"
          defaultChecked={false}
        />
        
        <Switch
          label="Enable caching"
          description="Cache inference results for faster responses"
          defaultChecked={true}
        />
        
        <Switch
          label="Collect usage analytics"
          description="Track model performance and usage patterns"
          defaultChecked={true}
        />
        
        <Switch
          label="Auto-scale resources"
          description="Automatically adjust compute resources based on demand"
          defaultChecked={false}
        />
        
        <Switch
          label="Beta features"
          description="Enable experimental features for this model"
          defaultChecked={false}
        />
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Model-specific settings with various configuration options.',
      },
    },
  },
};

export const PrivacySettings: Story = {
  render: () => (
    <div className="w-96 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Privacy & Data</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Switch
            label="Data collection"
            description="Allow collection of usage data for service improvement"
            defaultChecked={true}
          />
          
          <Switch
            label="Personalized recommendations"
            description="Use your activity to suggest relevant models"
            defaultChecked={true}
          />
          
          <Switch
            label="Third-party integrations"
            description="Allow approved third-party services to access your data"
            defaultChecked={false}
          />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Communication</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Switch
            label="Marketing emails"
            description="Receive updates about new features and promotions"
            defaultChecked={false}
          />
          
          <Switch
            label="Security alerts"
            description="Get notified about important security events"
            defaultChecked={true}
          />
          
          <Switch
            label="Community updates"
            description="Receive news from the NeuroMarket community"
            defaultChecked={true}
          />
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Comprehensive privacy and communication settings.',
      },
    },
  },
};

export const AccessibilityFocused: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Accessibility Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Switch
          size="lg"
          label="High contrast mode"
          description="Increase contrast for better visibility"
          defaultChecked={false}
        />
        
        <Switch
          size="lg"
          label="Reduced motion"
          description="Minimize animations and transitions"
          defaultChecked={false}
        />
        
        <Switch
          size="lg"
          label="Screen reader support"
          description="Optimize interface for screen readers"
          defaultChecked={false}
        />
        
        <Switch
          size="lg"
          label="Keyboard navigation"
          description="Enable enhanced keyboard navigation"
          defaultChecked={true}
        />
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Accessibility-focused settings with larger switches for easier interaction.',
      },
    },
  },
};