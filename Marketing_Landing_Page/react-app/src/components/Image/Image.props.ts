import type { HTMLAttributes } from "react";

export interface ImageProps extends HTMLAttributes<HTMLElement>{
    source: string;
    text: string;
}