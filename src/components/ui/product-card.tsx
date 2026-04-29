import * as React from "react";
import { motion } from "motion/react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { ShieldCheck, Gem } from "lucide-react";

// cn function
export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}

// Button
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-bold ring-offset-[#020617] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-amber-500 text-blue-950 hover:bg-amber-400 shadow-md",
        destructive: "bg-red-500 text-white hover:bg-red-600",
        outline: "border border-amber-500/50 bg-transparent text-amber-500 hover:bg-amber-500/10",
        secondary: "bg-blue-900/50 text-white hover:bg-blue-900/80 border border-white/10",
        ghost: "hover:bg-white/10 text-slate-300",
        link: "text-amber-500 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-md px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

// Define the props for the ProductCard component
export interface ProductCardProps {
  title: string;
  description: string;
  features?: string[];
  buttonText: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  isPremium?: boolean;
}

// Framer Motion variants for animations
const cardVariants = {
  initial: { scale: 1, y: 0 },
  hover: {
    scale: 1.03,
    y: -5,
    boxShadow: "0px 15px 30px -5px rgba(245, 158, 11, 0.15)", // Amber tinted shadow
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

const imageVariants = {
  initial: { scale: 1, rotate: 0 },
  hover: {
    scale: 1.1,
    rotate: -2,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

export const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  (
    {
      className,
      title,
      description,
      features,
      buttonText,
      imageSrc,
      imageAlt,
      isPremium = false,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        variants={cardVariants}
        initial="initial"
        whileHover="hover"
        className={cn(
          "relative flex flex-col justify-between rounded-2xl border bg-[#0f172a]/80 backdrop-blur-md p-6 text-white shadow-xl transition-shadow duration-300",
          isPremium ? "border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.1)]" : "border-white/10",
          className
        )}
        {...props}
      >
        <div className="flex flex-col space-y-4">
          {/* Card Header with optional image */}
          <div className="flex justify-between items-start gap-4">
            <div>
              <h3 className={cn("text-2xl font-bold", isPremium && "text-amber-500")}>{title}</h3>
            </div>
            {imageSrc && (
              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10">
                <motion.img
                  src={imageSrc}
                  alt={imageAlt || title}
                  className="w-full h-full object-cover"
                  variants={imageVariants}
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
          </div>

          {/* Card Description */}
          <p className="text-slate-300 leading-relaxed text-sm h-16">{description}</p>

          {/* Feature List */}
          {features && (
            <ul className="space-y-3 pt-4 border-t border-white/10">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  {isPremium ? (
                    <Gem className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                  )}
                  <span className="text-sm text-slate-200">{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Card Footer with Button */}
        <div className="mt-8">
          <Button variant={isPremium ? "default" : "secondary"} className="w-full" asChild>
            <a href="#buyer">{buttonText}</a>
          </Button>
        </div>
      </motion.div>
    );
  }
);
ProductCard.displayName = "ProductCard";
