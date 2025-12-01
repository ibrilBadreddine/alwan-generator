# Alwan Theme Generator

<img src="https://i.pinimg.com/736x/3f/bc/76/3fbc763ea5d4cee40fc5f892793a8801.jpg" alt="alwan" width="400" />

## Why?

Working on the Material color system in Chameleon made me want to try generating the whole palette from one color using pure CSS. The [Google Material package](https://github.com/material-foundation/material-theme-builder) causes UI shifts or a loading delay, so a pure CSS version skips all that. It's not perfectly accurate, but it's super close. Performance gang gang.

## How to Use?

1. Pick your brand color:

```css
:root {
  --brand-hue: 333;
  --brand-saturation: 86%;
}
```

2. Use your tokens:

```css
.button {
  background: var(--color-primary);
  color: var(--color-on-primary);
}
```

3. Dark mode:

```html
<body data-theme="dark"></body>
```

## How it Works?

Check [generator.css](/src/assets/styles/_base/generator.css) file

## Resources

- Material theme builder: [REF](https://github.com/material-foundation/material-theme-builder)
- Chameleon theme config: [REF](https://github.com/youcan-shop/chameleon/blob/main/snippets/config-theme.liquid)
- Color picker (Celeste): [REF](https://github.com/youcan-shop/celeste/tree/main/packages/celeste-vue/src/components/color-picker)
