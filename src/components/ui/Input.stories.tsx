import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible input component with label, error states, and helper text. Supports all standard HTML input attributes.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'search', 'url', 'tel'],
      description: 'Input type',
    },
    label: {
      control: { type: 'text' },
      description: 'Label text for the input',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text',
    },
    error: {
      control: { type: 'text' },
      description: 'Error message to display',
    },
    helperText: {
      control: { type: 'text' },
      description: 'Helper text to display below input',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disable the input',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Model Name',
    placeholder: 'Enter model name',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Model Description',
    placeholder: 'Describe your AI model',
    helperText: 'Provide a clear description to help users understand your model\'s capabilities.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    error: 'Please enter a valid email address',
    defaultValue: 'invalid-email',
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    helperText: 'Must be at least 8 characters long',
  },
};

export const Number: Story = {
  args: {
    type: 'number',
    label: 'Model Price (ETH)',
    placeholder: '0.01',
    helperText: 'Set the price for using your model',
  },
};

export const Search: Story = {
  args: {
    type: 'search',
    placeholder: 'Search models...',
    label: 'Search',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Model ID',
    defaultValue: 'model_12345',
    disabled: true,
    helperText: 'This field is automatically generated',
  },
};

export const FormExample: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <h2 className="text-lg font-semibold">Upload New Model</h2>
      <Input
        label="Model Name"
        placeholder="ResNet-50"
        helperText="Choose a descriptive name for your model"
      />
      <Input
        label="Description"
        placeholder="Deep learning model for image classification"
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          type="number"
          label="Price (ETH)"
          placeholder="0.01"
        />
        <Input
          label="Category"
          placeholder="Computer Vision"
        />
      </div>
      <Input
        type="url"
        label="Documentation URL"
        placeholder="https://example.com/docs"
        helperText="Optional: Link to model documentation"
      />
      <Input
        label="Tags"
        placeholder="pytorch, onnx, classification"
        helperText="Comma-separated tags to help users find your model"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example form using multiple input types and configurations.',
      },
    },
  },
};

export const ValidationStates: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <Input
        label="Valid Input"
        defaultValue="valid@example.com"
        helperText="This input is valid"
      />
      <Input
        label="Input with Error"
        defaultValue="invalid-email"
        error="Please enter a valid email address"
      />
      <Input
        label="Required Field"
        placeholder="This field is required"
        helperText="Please fill out this field"
      />
      <Input
        label="Disabled Field"
        defaultValue="Cannot be edited"
        disabled
        helperText="This field is read-only"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different validation states and input configurations.',
      },
    },
  },
};