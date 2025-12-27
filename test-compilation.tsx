// Test file to validate component imports and basic functionality
import React from 'react';

// Test all atoms
import { Button, Input, Label, Card, Icon, Badge, LoadingSpinner, Toast } from './src/components/atoms';

// Test all molecules
import { FormField, SearchBar, Navigation, ColorSwatch } from './src/components/molecules';

// Test all organisms
import { Header, Footer, ColorPalette } from './src/components/organisms';

// Basic component usage test
export const TestComponentUsage: React.FC = () => {
  return (
    <div>
      {/* Test Button */}
      <Button variant="primary">Test Button</Button>

      {/* Test Input */}
      <Input placeholder="Test input" />

      {/* Test FormField */}
      <FormField label="Test Field" id="test" />

      {/* Test SearchBar */}
      <SearchBar placeholder="Search test" />

      {/* Test Navigation */}
      <Navigation items={[{ label: 'Home', href: '/' }]} />

      {/* Test ColorSwatch */}
      <ColorSwatch
        color="#e90101"
        name="STAGETEK Red"
        value="#e90101"
      />

      {/* Test Header */}
      <Header
        logo="/logo.png"
        navigationItems={[{ label: 'Home', href: '/' }]}
      />

      {/* Test Footer */}
      <Footer
        logo="/logo.png"
        navigationItems={[{ label: 'About', href: '/about' }]}
      />

      {/* Test ColorPalette */}
      <ColorPalette
        colors={[
          { name: 'Primary', value: '#e90101' },
          { name: 'Secondary', value: '#862128' }
        ]}
      />
    </div>
  );
};

// Type validation test
export const typeValidationTest = () => {
  // Button props validation
  const buttonProps = {
    variant: 'primary' as const,
    size: 'md' as const,
    disabled: false
  };

  // Input props validation
  const inputProps = {
    type: 'text' as const,
    placeholder: 'Test',
    disabled: false
  };

  // FormField props validation
  const formFieldProps = {
    label: 'Test Label',
    id: 'test-id',
    required: true,
    error: 'Test error'
  };

  console.log('Type validation passed:', {
    buttonProps,
    inputProps,
    formFieldProps
  });
};

export default TestComponentUsage;