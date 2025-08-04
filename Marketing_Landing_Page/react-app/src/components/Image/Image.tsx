import type { HTMLAttributes } from "react";

export interface ImageProps extends HTMLAttributes<HTMLElement> {
  source: string;
  text: string;
}

function Image({ source, text, ...props }: ImageProps) {
  return <img src={"../../public" + source} alt={text} {...props}></img>;
}

export default Image;
