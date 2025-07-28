import type { ImageProps } from "./Image.props";

function Image({ source, text }: ImageProps) {
  return <img src={source} alt={text}></img>;
}

export default Image;
