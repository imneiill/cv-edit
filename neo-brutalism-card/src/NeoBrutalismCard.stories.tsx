import type { Meta, StoryObj } from '@storybook/react';
import { NeoBrutalismCard } from './index';

const meta: Meta<typeof NeoBrutalismCard> = {
  title: 'Components/NeoBrutalismCard',
  component: NeoBrutalismCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Neo Brutalism Card - Bold, high-contrast card component with offset shadows and vibrant accent colors.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    accentColor: {
      control: 'select',
      options: ['yellow', 'pink', 'blue', 'green', 'orange', 'purple'],
      description: 'Accent color variant',
      table: {
        defaultValue: { summary: 'yellow' },
      },
    },
    imageSrc: {
      control: 'text',
      description: 'Image source URL',
    },
    imageAlt: {
      control: 'text',
      description: 'Image alt text for accessibility',
    },
    date: {
      control: 'text',
      description: 'Date string to display',
    },
    title: {
      control: 'text',
      description: 'Card title',
    },
    description: {
      control: 'text',
      description: 'Card description',
    },
    linkText: {
      control: 'text',
      description: 'Link text',
      table: {
        defaultValue: { summary: 'Read More' },
      },
    },
    linkHref: {
      control: 'text',
      description: 'Link href',
      table: {
        defaultValue: { summary: '#' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof NeoBrutalismCard>;

export const Yellow: Story = {
  args: {
    imageSrc: 'https://picsum.photos/seed/neo1/640/320.jpg',
    imageAlt: 'Neo brutalism architecture',
    date: 'May 15th, 2023',
    title: 'Neo Brutallism',
    description: 'Neobrutalism is an aesthetic characterized by high contrast elements, bright colors, and bold shapes. It is often used to make a statement, as it is meant to be eye-catching and stand out to the viewer.',
    linkHref: '#',
    accentColor: 'yellow',
  },
};

export const Pink: Story = {
  args: {
    imageSrc: 'https://picsum.photos/seed/neo2/640/320.jpg',
    imageAlt: 'Bold typography design',
    date: 'June 22nd, 2023',
    title: 'Bold Typography',
    description: 'Typography that demands attention. Using weight, scale, and contrast to create hierarchy that guides the eye through content with purpose and clarity.',
    linkHref: '#',
    accentColor: 'pink',
  },
};

export const Blue: Story = {
  args: {
    imageSrc: 'https://picsum.photos/seed/neo3/640/320.jpg',
    imageAlt: 'High contrast UI design',
    date: 'July 10th, 2023',
    title: 'High Contrast UI',
    description: 'Interfaces that refuse to be ignored. Black borders, offset shadows, and pure color fills create depth without gradients or subtle shadows.',
    linkHref: '#',
    accentColor: 'blue',
  },
};

export const Green: Story = {
  args: {
    imageSrc: 'https://picsum.photos/seed/neo4/640/320.jpg',
    imageAlt: 'Vibrant color palette',
    date: 'August 5th, 2023',
    title: 'Vibrant Color Systems',
    description: 'Color as communication, not decoration. Six distinct accent colors that maintain accessibility while delivering maximum visual impact across all contexts.',
    linkHref: '#',
    accentColor: 'green',
  },
};

export const Orange: Story = {
  args: {
    imageSrc: 'https://picsum.photos/seed/neo5/640/320.jpg',
    imageAlt: 'Offset shadow effect',
    date: 'September 18th, 2023',
    title: 'Offset Shadows',
    description: 'The signature 8px offset shadow creates tangible depth. On hover, the shadow extends further while the card lifts — a tactile interaction that feels physical.',
    linkHref: '#',
    accentColor: 'orange',
  },
};

export const Purple: Story = {
  args: {
    imageSrc: 'https://picsum.photos/seed/neo6/640/320.jpg',
    imageAlt: 'Accessible design',
    date: 'October 30th, 2023',
    title: 'Accessible Brutalism',
    description: 'Bold doesn\'t mean inaccessible. Reduced motion support, high contrast mode, focus indicators, and semantic HTML ensure everyone experiences the design.',
    linkHref: '#',
    accentColor: 'purple',
  },
};

export const AllColors: Story = {
  render: () => (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      maxWidth: '1200px',
    }}>
      {['yellow', 'pink', 'blue', 'green', 'orange', 'purple'].map((color) => (
        <NeoBrutalismCard
          key={color}
          imageSrc={`https://picsum.photos/seed/neo-${color}/640/320.jpg`}
          imageAlt={`${color} accent example`}
          date={`${color.charAt(0).toUpperCase() + color.slice(1)} Example`}
          title={`${color.charAt(0).toUpperCase() + color.slice(1)} Accent`}
          description={`This card uses the ${color} accent color variant.`}
          linkHref="#"
          accentColor={color as any}
        />
      ))}
    </div>
  ),
};