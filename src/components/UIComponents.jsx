// UI Components (shadcn/ui replacements)

export const Button = ({ children, className = "", ...props }) => {
    return <button className={`button ${className}`} {...props}>{children}</button>;
};

export const Card = ({ children, className }) => <div className={`card ${className}`}>{children}</div>;
export const CardHeader = ({ children, className }) => <div className={`card-header ${className}`}>{children}</div>;
export const CardTitle = ({ children, className }) => <h3 className={`card-title ${className}`}>{children}</h3>;
export const CardContent = ({ children, className }) => <div className={`card-content ${className}`}>{children}</div>;
export const Badge = ({ children, className }) => <span className={`badge ${className}`}>{children}</span>;
export const Input = ({ className, ...props }) => <input className={`input ${className}`} {...props} />;

export default { Button, Card, CardHeader, CardTitle, CardContent, Badge, Input };
