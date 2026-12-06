import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import typography from "@tailwindcss/typography";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{md,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			// Brand tokens (marca/design-system/tokens.json). P1 maps shadcn vars onto these.
  			ct: {
  				ground: 'var(--ct-ground)',
  				surface: 'rgb(var(--ct-surface-rgb) / <alpha-value>)',
  				line: 'var(--ct-line)',
  				ink: 'var(--ct-ink)',
  				'ink-muted': 'var(--ct-ink-muted)',
  				signal: 'var(--ct-signal)',
  				'signal-text': 'var(--ct-signal-text)',
  				'on-signal': 'var(--ct-on-signal)',
  				ember: 'var(--ct-ember)',
  				coral: 'var(--ct-coral)',
  				teal: 'var(--ct-teal)',
  				'ink-on-teal': 'var(--ct-ink-on-teal)',
  				leaf: 'var(--ct-leaf)'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			'ct-sm': 'var(--ct-radius-sm)',
  			'ct-md': 'var(--ct-radius-md)',
  			'ct-lg': 'var(--ct-radius-lg)',
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [tailwindcssAnimate, typography],
};
export default config;
