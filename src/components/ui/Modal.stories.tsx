import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { Input } from './Input';

const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible modal dialog component with backdrop, keyboard navigation, and multiple sizes. Includes accessibility features and smooth animations.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Size of the modal dialog',
    },
    isOpen: {
      control: { type: 'boolean' },
      description: 'Controls modal visibility',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper component for interactive stories
const ModalWrapper = ({ 
  children, 
  title, 
  description, 
  size = 'md' 
}: { 
  children: React.ReactNode;
  title?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Open Modal
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        {...(title && { title })}
        {...(description && { description })}
        size={size}
      >
        {children}
      </Modal>
    </>
  );
};

export const Basic: Story = {
  render: () => (
    <ModalWrapper title="Basic Modal" description="This is a basic modal example">
      <p>This is the modal content. You can put any React components here.</p>
      <div className="mt-4 flex gap-2 justify-end">
        <Button variant="outline">Cancel</Button>
        <Button>Confirm</Button>
      </div>
    </ModalWrapper>
  ),
};

export const Small: Story = {
  render: () => (
    <ModalWrapper 
      title="Small Modal" 
      description="A compact modal for simple confirmations"
      size="sm"
    >
      <p className="text-sm">Are you sure you want to delete this item?</p>
      <div className="mt-4 flex gap-2 justify-end">
        <Button variant="outline" size="sm">Cancel</Button>
        <Button variant="destructive" size="sm">Delete</Button>
      </div>
    </ModalWrapper>
  ),
};

export const Large: Story = {
  render: () => (
    <ModalWrapper 
      title="Large Modal" 
      description="A spacious modal for complex forms and content"
      size="lg"
    >
      <div className="space-y-4">
        <Input label="Model Name" placeholder="Enter model name" />
        <Input label="Description" placeholder="Enter model description" />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Price (ETH)" placeholder="0.01" />
          <Input label="Category" placeholder="Computer Vision" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Model File</label>
          <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
            <p className="text-muted-foreground">Drag and drop your model file here</p>
            <Button variant="outline" className="mt-2">Browse Files</Button>
          </div>
        </div>
      </div>
      <div className="mt-6 flex gap-2 justify-end">
        <Button variant="outline">Cancel</Button>
        <Button>Upload Model</Button>
      </div>
    </ModalWrapper>
  ),
};

export const ExtraLarge: Story = {
  render: () => (
    <ModalWrapper 
      title="Model Analytics Dashboard" 
      description="Comprehensive analytics for your AI model"
      size="xl"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted rounded-lg p-4">
            <h3 className="font-semibold">Total Usage</h3>
            <p className="text-2xl font-bold text-primary">1,234</p>
            <p className="text-sm text-muted-foreground">+12% from last month</p>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <h3 className="font-semibold">Revenue</h3>
            <p className="text-2xl font-bold text-primary">12.34 ETH</p>
            <p className="text-sm text-muted-foreground">+8% from last month</p>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <h3 className="font-semibold">Rating</h3>
            <p className="text-2xl font-bold text-primary">4.8/5</p>
            <p className="text-sm text-muted-foreground">Based on 156 reviews</p>
          </div>
        </div>
        
        <div className="bg-muted rounded-lg p-4 h-64 flex items-center justify-center">
          <p className="text-muted-foreground">Chart placeholder</p>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold">Recent Activity</h3>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex justify-between items-center py-2 border-b">
              <div>
                <p className="font-medium">Model inference #{i}</p>
                <p className="text-sm text-muted-foreground">2 hours ago</p>
              </div>
              <div className="text-right">
                <p className="font-medium">0.01 ETH</p>
                <p className="text-sm text-success">Success</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex gap-2 justify-end">
        <Button variant="outline">Export Data</Button>
        <Button>Close</Button>
      </div>
    </ModalWrapper>
  ),
};

export const WithoutHeader: Story = {
  render: () => (
    <ModalWrapper>
      <div className="text-center space-y-4">
        <div className="mx-auto w-12 h-12 bg-success rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-success-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold">Model Uploaded Successfully!</h2>
        <p className="text-muted-foreground">
          Your AI model has been uploaded and is now available in the marketplace.
        </p>
        <Button className="w-full">View Model</Button>
      </div>
    </ModalWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Modal without header for custom layouts like success messages.',
      },
    },
  },
};

export const ConfirmationDialog: Story = {
  render: () => (
    <ModalWrapper 
      title="Delete Model" 
      description="This action cannot be undone"
      size="sm"
    >
      <div className="space-y-4">
        <p className="text-sm">
          Are you sure you want to delete <strong>"ResNet-50 Model"</strong>? 
          This will permanently remove the model from the marketplace and all associated data.
        </p>
        <div className="bg-error/10 border border-error/20 rounded-lg p-3">
          <p className="text-sm text-error">
            ⚠️ This action is irreversible and will affect all users currently using this model.
          </p>
        </div>
      </div>
      <div className="mt-6 flex gap-2 justify-end">
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Delete Model</Button>
      </div>
    </ModalWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Confirmation dialog with warning message for destructive actions.',
      },
    },
  },
};