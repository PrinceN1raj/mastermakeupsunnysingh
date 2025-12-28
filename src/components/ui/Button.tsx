import { ButtonHTMLAttributes, forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-none font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 uppercase tracking-wider',
                    {
                        'bg-gold text-black hover:bg-white hover:text-black': variant === 'primary',
                        'bg-muted text-foreground hover:bg-foreground hover:text-background': variant === 'secondary',
                        'border-2 border-gold text-gold bg-transparent hover:bg-gold hover:text-black': variant === 'outline',
                        'hover:bg-muted': variant === 'ghost',
                        'h-10 px-4 text-xs': size === 'sm',
                        'h-12 px-8 text-sm': size === 'md',
                        'h-14 px-10 text-base': size === 'lg',
                    },
                    className
                )}
                disabled={isLoading}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = 'Button';

export { Button };
