import type { Meta, StoryObj } from '@storybook/react';
import { Container, Grid, Flex } from './Layout';
import { Card, CardContent, CardHeader, CardTitle } from './Card';
import { Button } from './Button';

const meta: Meta<typeof Container> = {
  title: 'UI/Layout',
  component: Container,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Layout components for creating responsive and structured page layouts. Includes Container, Grid, and Flex components.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Container Stories
export const ContainerSizes: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="text-lg font-semibold mb-4">Container Sizes</h3>
        
        <div className="space-y-4">
          <Container size="sm" className="bg-primary/10 border border-primary/20 rounded-lg py-4">
            <p className="text-center">Small Container (max-w-2xl)</p>
          </Container>
          
          <Container size="md" className="bg-primary/10 border border-primary/20 rounded-lg py-4">
            <p className="text-center">Medium Container (max-w-4xl)</p>
          </Container>
          
          <Container size="lg" className="bg-primary/10 border border-primary/20 rounded-lg py-4">
            <p className="text-center">Large Container (max-w-6xl) - Default</p>
          </Container>
          
          <Container size="xl" className="bg-primary/10 border border-primary/20 rounded-lg py-4">
            <p className="text-center">Extra Large Container (max-w-7xl)</p>
          </Container>
          
          <Container size="full" className="bg-primary/10 border border-primary/20 rounded-lg py-4">
            <p className="text-center">Full Width Container</p>
          </Container>
        </div>
      </div>
    </div>
  ),
};

// Grid Stories
export const GridLayouts: Story = {
  render: () => (
    <Container className="space-y-8 py-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Grid Layouts</h3>
        
        <div className="space-y-8">
          <div>
            <h4 className="text-md font-medium mb-2">2 Columns</h4>
            <Grid cols={2} gap="md">
              {[1, 2].map((i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <p className="text-center">Grid Item {i}</p>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">3 Columns</h4>
            <Grid cols={3} gap="md">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <p className="text-center">Grid Item {i}</p>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">4 Columns</h4>
            <Grid cols={4} gap="sm">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <p className="text-center text-sm">Item {i}</p>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </div>
        </div>
      </div>
    </Container>
  ),
};

export const GridGaps: Story = {
  render: () => (
    <Container className="space-y-8 py-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Grid Gap Sizes</h3>
        
        <div className="space-y-8">
          <div>
            <h4 className="text-md font-medium mb-2">Small Gap</h4>
            <Grid cols={3} gap="sm">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <p className="text-center">Item {i}</p>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">Medium Gap (Default)</h4>
            <Grid cols={3} gap="md">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <p className="text-center">Item {i}</p>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">Large Gap</h4>
            <Grid cols={3} gap="lg">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <p className="text-center">Item {i}</p>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </div>
        </div>
      </div>
    </Container>
  ),
};

// Flex Stories
export const FlexLayouts: Story = {
  render: () => (
    <Container className="space-y-8 py-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Flex Layouts</h3>
        
        <div className="space-y-8">
          <div>
            <h4 className="text-md font-medium mb-2">Row Direction</h4>
            <Flex direction="row" gap="md" className="p-4 bg-muted rounded-lg">
              <Card className="flex-1">
                <CardContent className="p-4">
                  <p className="text-center">Item 1</p>
                </CardContent>
              </Card>
              <Card className="flex-1">
                <CardContent className="p-4">
                  <p className="text-center">Item 2</p>
                </CardContent>
              </Card>
              <Card className="flex-1">
                <CardContent className="p-4">
                  <p className="text-center">Item 3</p>
                </CardContent>
              </Card>
            </Flex>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">Column Direction</h4>
            <Flex direction="col" gap="md" className="p-4 bg-muted rounded-lg">
              <Card>
                <CardContent className="p-4">
                  <p className="text-center">Item 1</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-center">Item 2</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-center">Item 3</p>
                </CardContent>
              </Card>
            </Flex>
          </div>
        </div>
      </div>
    </Container>
  ),
};

export const FlexAlignment: Story = {
  render: () => (
    <Container className="space-y-8 py-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Flex Alignment</h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-md font-medium mb-2">Justify Content</h4>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">justify="start"</p>
                <Flex justify="start" className="p-4 bg-muted rounded-lg h-16">
                  <Button size="sm">Item 1</Button>
                  <Button size="sm">Item 2</Button>
                </Flex>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">justify="center"</p>
                <Flex justify="center" className="p-4 bg-muted rounded-lg h-16">
                  <Button size="sm">Item 1</Button>
                  <Button size="sm">Item 2</Button>
                </Flex>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">justify="end"</p>
                <Flex justify="end" className="p-4 bg-muted rounded-lg h-16">
                  <Button size="sm">Item 1</Button>
                  <Button size="sm">Item 2</Button>
                </Flex>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">justify="between"</p>
                <Flex justify="between" className="p-4 bg-muted rounded-lg h-16">
                  <Button size="sm">Item 1</Button>
                  <Button size="sm">Item 2</Button>
                </Flex>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">Align Items</h4>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">align="start"</p>
                <Flex align="start" className="p-4 bg-muted rounded-lg h-20">
                  <Button size="sm">Short</Button>
                  <Button>Medium Button</Button>
                  <Button size="lg">Large Button Text</Button>
                </Flex>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">align="center"</p>
                <Flex align="center" className="p-4 bg-muted rounded-lg h-20">
                  <Button size="sm">Short</Button>
                  <Button>Medium Button</Button>
                  <Button size="lg">Large Button Text</Button>
                </Flex>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">align="end"</p>
                <Flex align="end" className="p-4 bg-muted rounded-lg h-20">
                  <Button size="sm">Short</Button>
                  <Button>Medium Button</Button>
                  <Button size="lg">Large Button Text</Button>
                </Flex>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  ),
};

export const ResponsiveLayout: Story = {
  render: () => (
    <Container>
      <div className="py-8">
        <h3 className="text-lg font-semibold mb-4">Responsive AI Model Marketplace Layout</h3>
        
        {/* Header */}
        <Flex justify="between" align="center" className="mb-8 p-4 bg-card border rounded-lg">
          <div>
            <h1 className="text-xl font-bold">NeuroMarket</h1>
            <p className="text-sm text-muted-foreground">AI Model Marketplace</p>
          </div>
          <Flex gap="sm">
            <Button variant="outline">Connect Wallet</Button>
            <Button>Upload Model</Button>
          </Flex>
        </Flex>
        
        {/* Filters and Search */}
        <Flex direction="col" gap="md" className="mb-6">
          <Flex justify="between" align="center" wrap>
            <h2 className="text-lg font-semibold">Browse Models</h2>
            <Flex gap="sm" wrap>
              <Button variant="outline" size="sm">All Categories</Button>
              <Button variant="outline" size="sm">Computer Vision</Button>
              <Button variant="outline" size="sm">NLP</Button>
              <Button variant="outline" size="sm">Audio</Button>
            </Flex>
          </Flex>
        </Flex>
        
        {/* Model Grid */}
        <Grid cols={3} gap="md">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>AI Model {i}</CardTitle>
              </CardHeader>
              <CardContent>
                <Flex direction="col" gap="sm">
                  <Flex justify="between" align="center">
                    <span className="text-sm text-muted-foreground">Price:</span>
                    <span className="font-medium">0.0{i} ETH</span>
                  </Flex>
                  <Flex justify="between" align="center">
                    <span className="text-sm text-muted-foreground">Usage:</span>
                    <span className="font-medium">{i * 123}</span>
                  </Flex>
                  <Button className="w-full mt-2" size="sm">
                    Use Model
                  </Button>
                </Flex>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </div>
    </Container>
  ),
};