import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { 
  Button, 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  Badge,
  Input,
  Progress,
  Switch,
  LoadingSpinner,
  Container,
  Grid,
  Flex,
  Skeleton,
  Tooltip
} from './index';

const meta: Meta = {
  title: 'Design System/Overview',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Complete overview of the NeuroMarket Design System showcasing all components working together.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const CompleteDesignSystem: Story = {
  render: () => (
    <div className="min-h-screen bg-background">
      <Container className="py-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gradient">NeuroMarket Design System</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive component library built for the AI marketplace platform with performance, 
            accessibility, and developer experience in mind.
          </p>
        </div>

        {/* Color Palette */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Color System</h2>
          <Grid cols={4} gap="md">
            <Card>
              <CardContent className="p-6 space-y-3">
                <div className="w-full h-16 bg-primary rounded"></div>
                <div>
                  <h3 className="font-medium">Primary</h3>
                  <p className="text-sm text-muted-foreground">Brand color for CTAs and highlights</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 space-y-3">
                <div className="w-full h-16 bg-success rounded"></div>
                <div>
                  <h3 className="font-medium">Success</h3>
                  <p className="text-sm text-muted-foreground">Positive actions and states</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 space-y-3">
                <div className="w-full h-16 bg-warning rounded"></div>
                <div>
                  <h3 className="font-medium">Warning</h3>
                  <p className="text-sm text-muted-foreground">Caution and attention states</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 space-y-3">
                <div className="w-full h-16 bg-error rounded"></div>
                <div>
                  <h3 className="font-medium">Error</h3>
                  <p className="text-sm text-muted-foreground">Error states and destructive actions</p>
                </div>
              </CardContent>
            </Card>
          </Grid>
        </section>

        {/* Typography */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Typography</h2>
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold">Heading 1 - 4xl Bold</h1>
                <h2 className="text-3xl font-semibold">Heading 2 - 3xl Semibold</h2>
                <h3 className="text-2xl font-semibold">Heading 3 - 2xl Semibold</h3>
                <h4 className="text-xl font-medium">Heading 4 - xl Medium</h4>
                <p className="text-base">Body text - Base Regular</p>
                <p className="text-sm text-muted-foreground">Caption text - Small Muted</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Buttons */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Buttons</h2>
          <Card>
            <CardContent className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-3">Variants</h3>
                <Flex gap="md" wrap>
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                </Flex>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-3">Sizes</h3>
                <Flex gap="md" align="center">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </Flex>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-3">States</h3>
                <Flex gap="md">
                  <Button loading>Loading</Button>
                  <Button disabled>Disabled</Button>
                  <Tooltip content="This button has a tooltip">
                    <Button>With Tooltip</Button>
                  </Tooltip>
                </Flex>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Form Components */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Form Components</h2>
          <Grid cols={2} gap="lg">
            <Card>
              <CardHeader>
                <CardTitle>Inputs & Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input 
                  label="Model Name" 
                  placeholder="Enter model name"
                  helperText="Choose a descriptive name"
                />
                
                <Input 
                  label="Price (ETH)" 
                  type="number"
                  placeholder="0.01"
                />
                
                <Input 
                  label="Email" 
                  type="email"
                  error="Please enter a valid email"
                  defaultValue="invalid-email"
                />
                
                <Switch 
                  label="Public Model"
                  description="Make this model discoverable by all users"
                  defaultChecked
                />
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Upload Progress</label>
                  <Progress value={75} showLabel />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Badges & Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Status Badges</h4>
                  <Flex gap="sm" wrap>
                    <Badge variant="success">Active</Badge>
                    <Badge variant="warning">Training</Badge>
                    <Badge variant="error">Failed</Badge>
                    <Badge variant="outline">Draft</Badge>
                  </Flex>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">Category Tags</h4>
                  <Flex gap="sm" wrap>
                    <Badge variant="secondary">Computer Vision</Badge>
                    <Badge variant="secondary">NLP</Badge>
                    <Badge variant="secondary">Audio</Badge>
                    <Badge variant="secondary">PyTorch</Badge>
                  </Flex>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">Loading States</h4>
                  <Flex gap="md" align="center">
                    <LoadingSpinner size="sm" />
                    <LoadingSpinner size="md" />
                    <LoadingSpinner size="lg" />
                  </Flex>
                </div>
              </CardContent>
            </Card>
          </Grid>
        </section>

        {/* AI Model Cards */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">AI Model Components</h2>
          <Grid cols={3} gap="md">
            {/* Active Model */}
            <Card>
              <CardHeader>
                <Flex justify="between" align="start">
                  <div>
                    <CardTitle>ResNet-50</CardTitle>
                    <p className="text-sm text-muted-foreground">Image Classification</p>
                  </div>
                  <Badge variant="success">Active</Badge>
                </Flex>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <Flex justify="between">
                    <span className="text-muted-foreground">Accuracy:</span>
                    <span>94.2%</span>
                  </Flex>
                  <Flex justify="between">
                    <span className="text-muted-foreground">Usage:</span>
                    <span>1,234 times</span>
                  </Flex>
                  <Flex justify="between">
                    <span className="text-muted-foreground">Price:</span>
                    <span>0.01 ETH</span>
                  </Flex>
                </div>
                
                <Flex gap="sm">
                  <Badge variant="outline" className="text-xs">ONNX</Badge>
                  <Badge variant="outline" className="text-xs">GPU</Badge>
                </Flex>
                
                <Flex gap="sm">
                  <Button className="flex-1" size="sm">Use Model</Button>
                  <Tooltip content="View detailed information">
                    <Button variant="outline" size="sm">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </Button>
                  </Tooltip>
                </Flex>
              </CardContent>
            </Card>

            {/* Training Model */}
            <Card>
              <CardHeader>
                <Flex justify="between" align="start">
                  <div>
                    <CardTitle>BERT-Base</CardTitle>
                    <p className="text-sm text-muted-foreground">Natural Language</p>
                  </div>
                  <Badge variant="warning">Training</Badge>
                </Flex>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <Flex justify="between" className="text-sm mb-1">
                      <span>Training Progress</span>
                      <span>68%</span>
                    </Flex>
                    <Progress value={68} size="sm" />
                  </div>
                  
                  <div className="text-sm space-y-1">
                    <Flex justify="between">
                      <span className="text-muted-foreground">Epoch:</span>
                      <span>34/50</span>
                    </Flex>
                    <Flex justify="between">
                      <span className="text-muted-foreground">Loss:</span>
                      <span>0.234</span>
                    </Flex>
                  </div>
                </div>
                
                <Flex gap="sm">
                  <Badge variant="outline" className="text-xs">PyTorch</Badge>
                  <Badge variant="outline" className="text-xs">Transformer</Badge>
                </Flex>
                
                <Button variant="outline" className="w-full" size="sm" disabled>
                  Training in Progress
                </Button>
              </CardContent>
            </Card>

            {/* Loading Model */}
            <Card>
              <CardHeader>
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="40%" />
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Skeleton variant="text" width="100%" />
                  <Skeleton variant="text" width="80%" />
                  <Skeleton variant="text" width="90%" />
                </div>
                
                <Flex gap="sm">
                  <Skeleton variant="rectangular" width={60} height={20} />
                  <Skeleton variant="rectangular" width={40} height={20} />
                </Flex>
                
                <Skeleton variant="rectangular" width="100%" height={32} />
              </CardContent>
            </Card>
          </Grid>
        </section>

        {/* Layout Components */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Layout System</h2>
          <Card>
            <CardHeader>
              <CardTitle>Responsive Grid & Flex Layouts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-3">Flex Layout Examples</h4>
                <div className="space-y-3">
                  <Flex justify="between" align="center" className="p-3 bg-muted rounded">
                    <span className="text-sm">Space Between</span>
                    <Button size="sm">Action</Button>
                  </Flex>
                  
                  <Flex justify="center" gap="md" className="p-3 bg-muted rounded">
                    <Button size="sm" variant="outline">Cancel</Button>
                    <Button size="sm">Confirm</Button>
                  </Flex>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-3">Grid Layout (Auto-responsive)</h4>
                <Grid cols={4} gap="sm">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="p-4 bg-muted rounded text-center text-sm">
                      Grid Item {i}
                    </div>
                  ))}
                </Grid>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Interactive States */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Interactive States</h2>
          <Grid cols={2} gap="lg">
            <Card>
              <CardHeader>
                <CardTitle>Hover & Focus States</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  All interactive components include proper hover, focus, and active states 
                  with smooth transitions and accessibility support.
                </p>
                
                <div className="space-y-2">
                  <Button className="w-full">Hover me for effects</Button>
                  <Button variant="outline" className="w-full">Focus with keyboard</Button>
                </div>
                
                <Input placeholder="Focus to see ring outline" />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Accessibility Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <Badge variant="success" className="text-xs">✓</Badge>
                    Keyboard navigation support
                  </li>
                  <li className="flex items-center gap-2">
                    <Badge variant="success" className="text-xs">✓</Badge>
                    Screen reader compatibility
                  </li>
                  <li className="flex items-center gap-2">
                    <Badge variant="success" className="text-xs">✓</Badge>
                    ARIA labels and roles
                  </li>
                  <li className="flex items-center gap-2">
                    <Badge variant="success" className="text-xs">✓</Badge>
                    High contrast support
                  </li>
                  <li className="flex items-center gap-2">
                    <Badge variant="success" className="text-xs">✓</Badge>
                    Focus management
                  </li>
                </ul>
              </CardContent>
            </Card>
          </Grid>
        </section>

        {/* Performance Features */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Performance Optimizations</h2>
          <Grid cols={3} gap="md">
            <Card>
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-medium">Lazy Loading</h3>
                <p className="text-sm text-muted-foreground">
                  Components load on-demand for optimal performance
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-medium">Tree Shaking</h3>
                <p className="text-sm text-muted-foreground">
                  Import only what you need for smaller bundles
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-medium">Smooth Animations</h3>
                <p className="text-sm text-muted-foreground">
                  Hardware-accelerated transitions and micro-interactions
                </p>
              </CardContent>
            </Card>
          </Grid>
        </section>

        {/* Footer */}
        <div className="text-center pt-8 border-t">
          <p className="text-muted-foreground">
            Built with React, TypeScript, Tailwind CSS, and Storybook
          </p>
        </div>
      </Container>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of the NeuroMarket Design System with all components, patterns, and features.',
      },
    },
  },
};

export const ComponentShowcase: Story = {
  render: () => (
    <Container className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Button Showcase */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Buttons</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full">Primary Button</Button>
            <Button variant="outline" className="w-full">Outline Button</Button>
            <Button variant="ghost" className="w-full">Ghost Button</Button>
          </CardContent>
        </Card>

        {/* Form Showcase */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Form Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Text input" />
            <Switch label="Toggle switch" />
            <Progress value={60} showLabel />
          </CardContent>
        </Card>

        {/* Status Showcase */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Status & Feedback</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Flex gap="sm" wrap>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
            </Flex>
            <Flex justify="center">
              <LoadingSpinner />
            </Flex>
          </CardContent>
        </Card>
      </div>
    </Container>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Quick overview of key components in a compact layout.',
      },
    },
  },
};