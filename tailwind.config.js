/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Кастомная палитра для бренда керамики
                brand: {
                    ocean: '#1e3a8a',    // Ocean Wave
                    forest: '#14532d',   // Forest Fern
                    terracotta: '#c2410c', // Terracotta Dot
                    star: '#eab308',     // Yellow Star
                },
                stone: {
                    950: '#0c0a09',
                },
                keyframes: {
                    float: {
                        '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                        '50%': { transform: 'translateY(-20px) rotate(5deg)' },
                    }
                },
                animation: {
                    float: 'float 6s ease-in-out infinite',
                }
            },
            fontFamily: {
                serif: ['var(--font-serif)', 'Georgia', 'serif'],
                sans: ['var(--font-sans)', 'Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
};