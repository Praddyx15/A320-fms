import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				cockpit: {
					primary: 'hsl(var(--cockpit-primary))',
					background: 'hsl(var(--cockpit-background))',
					panel: 'hsl(var(--cockpit-panel))',
					dark: 'hsl(var(--cockpit-dark))',
					bezel: 'hsl(var(--cockpit-bezel))',
					border: 'hsl(var(--cockpit-border))'
				},
				display: {
					green: 'hsl(var(--display-green))',
					cyan: 'hsl(var(--display-cyan))',
					magenta: 'hsl(var(--display-magenta))',
					amber: 'hsl(var(--display-amber))',
					red: 'hsl(var(--display-red))',
					white: 'hsl(var(--display-white))'
				},
				pfd: {
					background: 'hsl(var(--pfd-background))',
					sky: 'hsl(var(--pfd-sky))',
					ground: 'hsl(var(--pfd-ground))'
				},
				mcdu: {
					background: 'hsl(var(--mcdu-background))',
					text: 'hsl(var(--mcdu-text))',
					bezel: 'hsl(var(--mcdu-bezel))'
				},
				fcu: {
					background: 'hsl(var(--fcu-background))',
					display: 'hsl(var(--fcu-display))',
					text: 'hsl(var(--fcu-text))',
					button: 'hsl(var(--fcu-button))',
					active: 'hsl(var(--fcu-active))'
				}
			},
			fontFamily: {
				fms: ['HoneywellMCDU', 'monospace'],
				pfd: ['ECAMFontRegular', 'monospace'],
				mcdu: ['HoneywellMCDU', 'monospace'],
				'mcdu-small': ['HoneywellMCDUSmall', 'monospace'],
				fcu: ['AirbusFCU', 'monospace']
			},
			transitionProperty: {
				smooth: 'var(--transition-smooth)'
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
