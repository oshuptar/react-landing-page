import type { ImageProps } from "./Image.props";

function Image({ source, text, className, ...props }: ImageProps) {
  return <img src={source} alt={text} className={className} {...props}></img>;
}

export default Image;
