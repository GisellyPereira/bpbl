import { cn } from "@/components/ui";

type OrnamentoProps = { className?: string };

export function CantoSimples({ className }: OrnamentoProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
      aria-hidden="true"
      className={cn("absolute", className)}
    >
      <path d="M.6 17.4V7.2C.6 3.6 3.6.6 7.2.6h10.2M3.6 13.8c0-3.6 1.8-6.6 5.4-7.2" />
    </svg>
  );
}

export function CantoVoluta({ className }: OrnamentoProps) {
  return (
    <svg
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.87"
      aria-hidden="true"
      className={cn("absolute", className)}
    >
      <path d="M.87 25.13V10.4C.87 5.2 5.2.87 10.4.87h14.73M5.2 19.93c0-5.2 2.6-9.53 7.8-10.4M9.53 5.2c.87 3.47 3.47 5.2 6.94 5.2" />
    </svg>
  );
}

export function Losango({ className }: OrnamentoProps) {
  return (
    <svg
      viewBox="0 0 84 12"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={cn("absolute", className)}
    >
      <path d="M0 6h32m20 0h32M42 1l5 5-5 5-5-5 5-5Z" />
    </svg>
  );
}

export function CantoFloral({ className }: OrnamentoProps) {
  return (
    <svg
      viewBox="0 0 43.57 43.57"
      fill="none"
      aria-hidden="true"
      className={cn("absolute", className)}
    >
      <g stroke="currentColor" strokeWidth="0.86" strokeLinecap="round">
        <path d="M1.94 31.11c0-10.94 2.43-20.66 10.94-25.52C18.96 1.94 26.25 1.94 33.54 1.94M3.16 3.16c6.08 4.86 10.94 9.72 13.37 13.37" />
        <path d="M11.67 8.02c4.86-4.86 13.37-3.65 12.15 1.22-1.22 3.64-6.08 2.43-4.86-1.22M8.02 11.67c-4.86 4.86-3.65 13.37 1.22 12.15 3.64-1.22 2.43-6.08-1.22-4.86M40.83 5.59c-3.64-1.22-7.29-1.22-9.72 2.43-3.65 4.86-12.15 2.43-17.01 6.08-3.65 4.86-1.22 13.37-6.08 17.01-3.65 2.43-3.65 6.08-2.43 9.72" />
      </g>
      <g fill="currentColor">
        <path d="M14.1 14.1C11.66 9.23 8.02 5.59 3.16 3.16c1.21 6.07 4.86 9.72 10.94 10.94Zm-1.22 1.21c-4.86-2.43-9.72-2.43-10.94-6.08-1.21 4.86 2.43 8.51 10.94 6.08Zm2.43-2.43c-2.43-4.86-2.43-9.72-6.08-10.94 4.86-1.21 8.51 2.43 6.08 10.94Z" />
        <path d="M25.03 3.16c2.43-3.65 6.08-3.65 9.73-2.43-2.43 2.43-6.08 3.64-9.73 2.43ZM3.16 25.03C-.49 27.47-.49 31.11.73 34.76c2.43-2.43 3.64-6.08 2.43-9.73Zm23.09-13.37c2.43 0 6.08 1.22 8.51-1.21-2.43-1.22-6.08-1.22-8.51 1.21Zm-14.58 14.59c0 2.43 1.21 6.08-1.22 8.51-1.21-2.43-1.21-6.08 1.22-8.51Z" />
        <path d="m16.53 15.31 2.43 2.43-2.43 2.43-2.43-2.43 2.43-2.43Z" />
        <circle cx="42.66" cy="5.34" r="0.92" />
        <circle cx="5.34" cy="42.66" r="0.92" />
      </g>
      <path d="m4.37 4.37 7.3 7.3" stroke="currentColor" strokeWidth="0.55" />
    </svg>
  );
}

export function FloreioCentral({ className }: OrnamentoProps) {
  return (
    <svg
      viewBox="0 0 74.06 20.88"
      fill="none"
      aria-hidden="true"
      className={cn("absolute", className)}
    >
      <path
        d="M.49 4.47h16.4m0 0c2.58 0 4.45.9 6.03 2.06m-6.03-2.06C19.88 0 27.34 1.49 27.34 5.97c0 1.57-1.26 2.32-2.43 2.23m-1.99-1.67c.7.52 1.35 1.1 1.99 1.67m-1.99-1.67c.23 1.04 1.09 1.6 1.99 1.67m-1.99-1.67a2.4 2.4 0 0 1-.06-.56m2.05 2.23c2.05 1.87 3.92 3.74 6.9 3.74 2.99 0 5.23-1.5 5.23-4.48 0 2.98 2.23 4.48 5.22 4.48 2.99 0 4.85-1.87 6.9-3.74m0 0c.64-.57 1.29-1.14 1.99-1.66m-1.99 1.66c-1.18.1-2.43-.65-2.43-2.23 0-4.48 7.46-5.97 10.44-1.5m-8.01 3.73c.9-.07 1.76-.63 1.99-1.67m0 0c1.58-1.16 3.45-2.06 6.02-2.06m-6.02 2.06c.04-.17.06-.36.06-.56m5.96-1.5h16.4"
        stroke="currentColor"
        strokeWidth="0.98"
        strokeLinecap="round"
      />
      <path
        d="M37.03 0c-5.22 4.47-4.47 8.95 0 13.42 4.47-4.47 5.22-8.95 0-13.42Zm-1.49 14.92c-5.22 0-8.2-2.99-8.2-5.97 4.47 0 7.45 1.49 8.2 5.97Zm2.98 0c5.22 0 8.2-2.99 8.2-5.97-4.47 0-7.45 1.49-8.2 5.97Zm-1.49 0 2.24 2.98-2.24 2.98-2.24-2.98 2.24-2.98Z"
        fill="currentColor"
      />
      <path d="M37.03 2.98v5.97" stroke="currentColor" strokeWidth="0.68" />
      <circle cx="4.95" cy="8.96" r="0.98" fill="currentColor" />
      <circle cx="69.11" cy="8.96" r="0.98" fill="currentColor" />
    </svg>
  );
}
