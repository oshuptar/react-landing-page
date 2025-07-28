import type { HTMLAttributes } from "react";

export interface ButtonProps extends HTMLAttributes<HTMLButtonElement>
{
    size: "small" | "large";
    isPrimary?: boolean;
    children: string;
}