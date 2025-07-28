import type { HTMLAttributes, ReactNode} from "react";

export interface NavItem {
    label: string;
    ref: string;
}

export interface NavBarProps extends HTMLAttributes<HTMLElement>{
    children: ReactNode;
}