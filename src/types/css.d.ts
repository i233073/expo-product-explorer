declare module '*.css';

declare module '*.module.css' {
  const classNames: { readonly [className: string]: string };
  export default classNames;
}
