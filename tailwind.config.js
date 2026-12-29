import colors from 'tailwindcss/colors'
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // blue = 主色（深青），green = 文献解读（紫红，类似 H&E 染色）
      colors: { blue: colors.teal, green: colors.fuchsia, gray: colors.slate },
      fontFamily: {
        sans: ['system-ui', '-apple-system', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', 'sans-serif'],
      },
    },
  },
}
